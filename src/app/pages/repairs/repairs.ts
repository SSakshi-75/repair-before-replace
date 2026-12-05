import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RepairService } from '../../core/services/repair.service';
import { Repair } from '../../core/models/repair.model';
import { Category } from '../../core/models/category.model';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb';
import { SearchBarComponent } from '../../shared/components/search-bar/search-bar';
import { RepairCardComponent } from '../../shared/components/repair-card/repair-card';

@Component({
  selector: 'app-repairs',
  standalone: true,
  imports: [FormsModule, BreadcrumbComponent, SearchBarComponent, RepairCardComponent],
  templateUrl: './repairs.html',
  styleUrl: './repairs.css'
})
export class RepairsComponent implements OnInit {
  private readonly repairService = inject(RepairService);
  private readonly route = inject(ActivatedRoute);

  allRepairs: Repair[] = [];
  filteredRepairs: Repair[] = [];
  categories: Category[] = [];

  searchQuery = '';
  selectedCategory = '';
  selectedDifficulty = '';
  sortBy: 'popular' | 'cost-asc' | 'title' = 'popular';

  readonly pageSize = 6;
  visibleCount = 6;

  ngOnInit(): void {
    this.repairService.getCategories().subscribe((cats) => {
      this.categories = cats;
    });

    this.repairService.getRepairs().subscribe((repairs) => {
      this.allRepairs = repairs;
      this.applyFilters();
    });

    this.route.queryParamMap.subscribe((params) => {
      const q = params.get('q');
      const cat = params.get('category');
      if (q !== null) this.searchQuery = q;
      if (cat !== null) this.selectedCategory = cat;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    const q = this.searchQuery.trim().toLowerCase();

    let result = this.allRepairs.filter((r) => {
      const matchesQuery =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q);
      const matchesCat =
        !this.selectedCategory ||
        r.category.toLowerCase() === this.selectedCategory.toLowerCase();
      const matchesDiff =
        !this.selectedDifficulty || r.difficulty === this.selectedDifficulty;
      return matchesQuery && matchesCat && matchesDiff;
    });

    if (this.sortBy === 'popular') {
      result = [...result].sort((a, b) => Number(!!b.popular) - Number(!!a.popular));
    } else if (this.sortBy === 'cost-asc') {
      result = [...result].sort((a, b) => a.minCost - b.minCost);
    } else if (this.sortBy === 'title') {
      result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    }

    this.filteredRepairs = result;
    this.visibleCount = this.pageSize;
  }

  get displayedRepairs(): Repair[] {
    return this.filteredRepairs.slice(0, this.visibleCount);
  }

  loadMore(): void {
    this.visibleCount += this.pageSize;
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = '';
    this.selectedDifficulty = '';
    this.sortBy = 'popular';
    this.applyFilters();
  }
}
