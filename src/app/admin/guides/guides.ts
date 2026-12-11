import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RepairService } from '../../core/services/repair.service';
import { AdminApiService } from '../../core/services/admin-api.service';
import { API_CONFIG } from '../../core/constants/api.constants';
import { Repair } from '../../core/models/repair.model';
import { Category } from '../../core/models/category.model';

type AdminRepair = Repair & { _id?: string };

@Component({
  selector: 'app-admin-guides',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './guides.html',
  styleUrl: './guides.css'
})
export class AdminGuidesComponent implements OnInit {
  private readonly repairService = inject(RepairService);
  private readonly api = inject(AdminApiService);
  private readonly cdr = inject(ChangeDetectorRef);

  guides: AdminRepair[] = [];
  filteredGuides: AdminRepair[] = [];
  categories: Category[] = [];

  searchQuery = '';
  categoryFilter = 'All';
  difficultyFilter = 'All';

  isLoading = false;
  isSaving = false;
  statusMessage = '';
  errorMessage = '';

  isModalOpen = false;
  editingId: string | number | null = null;
  formError = '';

  formModel = {
    title: '',
    category: 'Mobile Phones',
    difficulty: 'Easy' as 'Easy' | 'Medium' | 'Advanced',
    estimatedTime: '',
    minCost: 0,
    maxCost: 1000,
    description: ''
  };

  ngOnInit(): void {
    this.repairService.getCategories().subscribe((cats) => {
      this.categories = cats;
    });
    this.loadGuides();
  }

  async loadGuides(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';
    try {
      const res = await this.api.request<AdminRepair[]>(API_CONFIG.endpoints.repairs);
      this.guides = res.data || [];
      this.applyFilters();
    } catch {
      this.repairService.getRepairs().subscribe((repairs) => {
        this.guides = repairs.map((r) => ({ ...r }));
        this.applyFilters();
      });
      this.errorMessage = 'Backend offline — showing local fallback data.';
    } finally {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  applyFilters(): void {
    const q = this.searchQuery.trim().toLowerCase();
    this.filteredGuides = this.guides.filter((g) => {
      const matchQ =
        !q ||
        g.title.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.estimatedTime.toLowerCase().includes(q);
      const matchCat = this.categoryFilter === 'All' || g.category === this.categoryFilter;
      const matchDiff = this.difficultyFilter === 'All' || g.difficulty === this.difficultyFilter;
      return matchQ && matchCat && matchDiff;
    });
  }

  openAddModal(): void {
    this.editingId = null;
    this.formError = '';
    this.formModel = {
      title: '',
      category: this.categories[0]?.name || 'Mobile Phones',
      difficulty: 'Easy',
      estimatedTime: '30–60 mins',
      minCost: 200,
      maxCost: 1500,
      description: ''
    };
    this.isModalOpen = true;
  }

  openEditModal(guide: AdminRepair): void {
    this.editingId = guide._id ?? guide.id;
    this.formError = '';
    this.formModel = {
      title: guide.title,
      category: guide.category,
      difficulty: guide.difficulty,
      estimatedTime: guide.estimatedTime,
      minCost: guide.minCost,
      maxCost: guide.maxCost,
      description: guide.description
    };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  async saveGuide(): Promise<void> {
    this.formError = '';
    this.statusMessage = '';

    const title = this.formModel.title.trim();
    const estimatedTime = this.formModel.estimatedTime.trim();
    const description = this.formModel.description.trim();
    const minCost = Number(this.formModel.minCost);
    const maxCost = Number(this.formModel.maxCost);

    if (title.length < 3) {
      this.formError = 'Title kam se kam 3 characters ka hona chahiye.';
      return;
    }
    if (!estimatedTime) {
      this.formError = 'Estimated time zaroori hai.';
      return;
    }
    if (description.length < 5) {
      this.formError = 'Description kam se kam 5 characters ka likhein.';
      return;
    }
    if (Number.isNaN(minCost) || Number.isNaN(maxCost) || minCost < 0 || maxCost < minCost) {
      this.formError = 'Valid cost range daalein (Max Cost >= Min Cost aur >= 0).';
      return;
    }

    const payload = {
      title,
      category: this.formModel.category,
      difficulty: this.formModel.difficulty,
      estimatedTime,
      minCost,
      maxCost,
      description
    };

    this.isSaving = true;
    try {
      if (this.editingId !== null) {
        const res = await this.api.request<AdminRepair>(
          `${API_CONFIG.endpoints.repairs}/${this.editingId}`,
          { method: 'PUT', body: JSON.stringify(payload) }
        );
        if (res.data) {
          this.guides = this.guides.map((g) =>
            (g._id ?? g.id) === this.editingId ? res.data! : g
          );
        }
        this.statusMessage = 'Repair guide MongoDB mein update ho gaya.';
      } else {
        const res = await this.api.request<AdminRepair>(API_CONFIG.endpoints.repairs, {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        if (res.data) {
          this.guides = [res.data, ...this.guides];
        }
        this.statusMessage = 'Naya repair guide MongoDB mein save ho gaya.';
      }
      this.closeModal();
      this.applyFilters();
    } catch (err) {
      this.formError = err instanceof Error ? err.message : 'Save failed.';
    } finally {
      this.isSaving = false;
      this.cdr.detectChanges();
    }
  }

  async deleteGuide(guide: AdminRepair): Promise<void> {
    const id = guide._id ?? guide.id;
    this.statusMessage = '';
    this.errorMessage = '';
    try {
      await this.api.request(`${API_CONFIG.endpoints.repairs}/${id}`, { method: 'DELETE' });
      this.guides = this.guides.filter((g) => (g._id ?? g.id) !== id);
      this.applyFilters();
      this.statusMessage = 'Repair guide delete ho gaya.';
    } catch (err) {
      this.errorMessage = err instanceof Error ? err.message : 'Delete failed.';
    } finally {
      this.cdr.detectChanges();
    }
  }
}
