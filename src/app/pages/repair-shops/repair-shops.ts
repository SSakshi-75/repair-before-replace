import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ShopService } from '../../core/services/shop.service';
import { RepairService } from '../../core/services/repair.service';
import { Shop } from '../../core/models/shop.model';
import { Category } from '../../core/models/category.model';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb';
import { ShopCardComponent } from '../../shared/components/shop-card/shop-card';

@Component({
  selector: 'app-repair-shops',
  standalone: true,
  imports: [FormsModule, BreadcrumbComponent, ShopCardComponent],
  templateUrl: './repair-shops.html',
  styleUrl: './repair-shops.css'
})
export class RepairShopsComponent implements OnInit {
  private readonly shopService = inject(ShopService);
  private readonly repairService = inject(RepairService);
  private readonly route = inject(ActivatedRoute);

  allShops: Shop[] = [];
  filteredShops: Shop[] = [];
  categories: Category[] = [];
  cities: string[] = [];

  cityFilter = '';
  nameQuery = '';
  categoryFilter = '';

  ngOnInit(): void {
    this.shopService.getShops().subscribe((shops) => {
      this.allShops = shops;
      this.applyFilters();
    });

    this.shopService.getCities().subscribe((cities) => {
      this.cities = cities;
    });

    this.repairService.getCategories().subscribe((cats) => {
      this.categories = cats;
    });

    this.route.queryParamMap.subscribe((params) => {
      const city = params.get('city');
      const cat = params.get('category');
      if (city !== null) this.cityFilter = city;
      if (cat !== null) this.categoryFilter = cat;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    const cityQ = this.cityFilter.trim().toLowerCase();
    const nameQ = this.nameQuery.trim().toLowerCase();
    const catQ = this.categoryFilter.trim().toLowerCase();

    this.filteredShops = this.allShops.filter((s) => {
      const matchCity = !cityQ || s.city.toLowerCase().includes(cityQ);
      const matchName =
        !nameQ ||
        s.name.toLowerCase().includes(nameQ) ||
        s.address.toLowerCase().includes(nameQ) ||
        s.description.toLowerCase().includes(nameQ);
      const matchCat =
        !catQ || s.categories.some((c) => c.toLowerCase() === catQ);
      return matchCity && matchName && matchCat;
    });
  }

  resetFilters(): void {
    this.cityFilter = '';
    this.nameQuery = '';
    this.categoryFilter = '';
    this.applyFilters();
  }
}
