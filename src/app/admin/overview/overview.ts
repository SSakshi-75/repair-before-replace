import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RepairService } from '../../core/services/repair.service';
import { ShopService } from '../../core/services/shop.service';
import { StorageService } from '../../core/services/storage.service';
import { AdminApiService } from '../../core/services/admin-api.service';
import { API_CONFIG } from '../../core/constants/api.constants';
import { Repair } from '../../core/models/repair.model';
import { Shop } from '../../core/models/shop.model';

interface CategoryStat {
  name: string;
  count: number;
  percent: number;
}

interface OverviewApiStats {
  totalRepairs: number;
  totalShops: number;
  totalCategories: number;
  totalMessages: number;
  unreadMessages: number;
  avgMinCost: number;
  difficultyBreakdown: { Easy: number; Medium: number; Advanced: number };
}

@Component({
  selector: 'app-admin-overview',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './overview.html',
  styleUrl: './overview.css'
})
export class OverviewComponent implements OnInit {
  private readonly repairService = inject(RepairService);
  private readonly shopService = inject(ShopService);
  private readonly storage = inject(StorageService);
  private readonly api = inject(AdminApiService);
  private readonly cdr = inject(ChangeDetectorRef);

  repairs: Repair[] = [];
  shops: Shop[] = [];
  categoryCount = 0;
  cityCount = 0;

  easyCount = 0;
  mediumCount = 0;
  advancedCount = 0;
  avgMinCost = 0;

  savedGuidesCount = 0;
  contactMessagesCount = 0;
  costEstimatesCount = 0;

  categoryStats: CategoryStat[] = [];

  ngOnInit(): void {
    this.loadLocalBaseline();
    this.loadBackendStats();
  }

  private loadLocalBaseline(): void {
    this.repairService.getRepairs().subscribe((repairs) => {
      this.repairs = repairs;
      this.computeGuideStats(repairs);
    });

    this.repairService.getCategories().subscribe((cats) => {
      this.categoryCount = cats.length;
    });

    this.shopService.getShops().subscribe((shops) => {
      this.shops = shops;
    });

    this.shopService.getCities().subscribe((cities) => {
      this.cityCount = cities.length;
    });

    this.savedGuidesCount = this.repairService.getSavedRepairIds().length;
    this.contactMessagesCount = this.storage.getItem<unknown[]>('rbr_contact_submissions', []).length;
    this.costEstimatesCount = this.storage.getItem<unknown[]>('rbr_cost_estimates', []).length;
  }

  private async loadBackendStats(): Promise<void> {
    try {
      const [overviewRes, repairsRes] = await Promise.all([
        this.api.request<OverviewApiStats>('/admin/overview'),
        this.api.request<Repair[]>(API_CONFIG.endpoints.repairs)
      ]);

      if (overviewRes.stats) {
        this.categoryCount = overviewRes.stats.totalCategories;
        this.contactMessagesCount = overviewRes.stats.totalMessages;
        this.avgMinCost = overviewRes.stats.avgMinCost;
        this.easyCount = overviewRes.stats.difficultyBreakdown.Easy;
        this.mediumCount = overviewRes.stats.difficultyBreakdown.Medium;
        this.advancedCount = overviewRes.stats.difficultyBreakdown.Advanced;
      }

      if (repairsRes.data && repairsRes.data.length > 0) {
        this.repairs = repairsRes.data;
        this.computeGuideStats(repairsRes.data);
      }
    } catch {
      // Keep baseline stats if backend is offline
    } finally {
      this.cdr.detectChanges();
    }
  }

  private computeGuideStats(repairs: Repair[]): void {
    this.easyCount = repairs.filter((r) => r.difficulty === 'Easy').length;
    this.mediumCount = repairs.filter((r) => r.difficulty === 'Medium').length;
    this.advancedCount = repairs.filter((r) => r.difficulty === 'Advanced').length;

    if (repairs.length > 0) {
      const totalMin = repairs.reduce((sum, r) => sum + r.minCost, 0);
      this.avgMinCost = Math.round(totalMin / repairs.length);
    }

    const counts = new Map<string, number>();
    for (const r of repairs) {
      counts.set(r.category, (counts.get(r.category) ?? 0) + 1);
    }
    const max = Math.max(1, ...counts.values());
    this.categoryStats = Array.from(counts.entries())
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.round((count / max) * 100)
      }))
      .sort((a, b) => b.count - a.count);
  }
}
