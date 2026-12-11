import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ShopService } from '../../core/services/shop.service';
import { AdminApiService } from '../../core/services/admin-api.service';
import { API_CONFIG } from '../../core/constants/api.constants';
import { Shop } from '../../core/models/shop.model';

type AdminShop = Shop & { _id?: string };

@Component({
  selector: 'app-admin-shops',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './shops.html',
  styleUrl: './shops.css'
})
export class AdminShopsComponent implements OnInit {
  private readonly shopService = inject(ShopService);
  private readonly api = inject(AdminApiService);
  private readonly cdr = inject(ChangeDetectorRef);

  shops: AdminShop[] = [];
  filteredShops: AdminShop[] = [];
  searchQuery = '';
  cityFilter = 'All';

  isLoading = false;
  isSaving = false;
  statusMessage = '';
  errorMessage = '';

  isModalOpen = false;
  editingId: string | number | null = null;
  formError = '';

  formModel = {
    name: '',
    city: '',
    address: '',
    phone: '',
    categoriesText: '',
    description: ''
  };

  ngOnInit(): void {
    this.loadShops();
  }

  async loadShops(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';
    try {
      const res = await this.api.request<AdminShop[]>(API_CONFIG.endpoints.shops);
      this.shops = res.data || [];
      this.applyFilters();
    } catch {
      this.shopService.getShops().subscribe((shops) => {
        this.shops = shops.map((s) => ({ ...s }));
        this.applyFilters();
      });
      this.errorMessage = 'Backend offline — showing local fallback data.';
    } finally {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  get cities(): string[] {
    return Array.from(new Set(this.shops.map((s) => s.city))).sort();
  }

  applyFilters(): void {
    const q = this.searchQuery.trim().toLowerCase();
    this.filteredShops = this.shops.filter((s) => {
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q);
      const matchCity = this.cityFilter === 'All' || s.city === this.cityFilter;
      return matchQ && matchCity;
    });
  }

  openAddModal(): void {
    this.editingId = null;
    this.formError = '';
    this.formModel = {
      name: '',
      city: 'Delhi',
      address: '',
      phone: '+91 ',
      categoriesText: 'Mobile Phones, Laptops',
      description: ''
    };
    this.isModalOpen = true;
  }

  openEditModal(shop: AdminShop): void {
    this.editingId = shop._id ?? shop.id;
    this.formError = '';
    this.formModel = {
      name: shop.name,
      city: shop.city,
      address: shop.address,
      phone: shop.phone,
      categoriesText: shop.categories.join(', '),
      description: shop.description
    };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
  }

  async saveShop(): Promise<void> {
    this.formError = '';
    this.statusMessage = '';

    const name = this.formModel.name.trim();
    const city = this.formModel.city.trim();
    const address = this.formModel.address.trim();
    const phone = this.formModel.phone.trim();

    if (name.length < 2 || !city || !address || phone.length < 7) {
      this.formError = 'Shop name, city, address, aur valid phone number zaroori hai.';
      return;
    }

    const categories = this.formModel.categoriesText
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean);

    const payload = {
      name,
      city,
      address,
      phone,
      categories: categories.length ? categories : ['Electronics'],
      description: this.formModel.description.trim() || 'Local repair service shop.'
    };

    this.isSaving = true;
    try {
      if (this.editingId !== null) {
        const res = await this.api.request<AdminShop>(
          `${API_CONFIG.endpoints.shops}/${this.editingId}`,
          { method: 'PUT', body: JSON.stringify(payload) }
        );
        if (res.data) {
          this.shops = this.shops.map((s) =>
            (s._id ?? s.id) === this.editingId ? res.data! : s
          );
        }
        this.statusMessage = 'Repair shop MongoDB mein update ho gayi.';
      } else {
        const res = await this.api.request<AdminShop>(API_CONFIG.endpoints.shops, {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        if (res.data) {
          this.shops = [res.data, ...this.shops];
        }
        this.statusMessage = 'Nayi repair shop MongoDB mein save ho gayi.';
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

  async deleteShop(shop: AdminShop): Promise<void> {
    const id = shop._id ?? shop.id;
    this.statusMessage = '';
    this.errorMessage = '';
    try {
      await this.api.request(`${API_CONFIG.endpoints.shops}/${id}`, { method: 'DELETE' });
      this.shops = this.shops.filter((s) => (s._id ?? s.id) !== id);
      this.applyFilters();
      this.statusMessage = 'Repair shop delete ho gayi.';
    } catch (err) {
      this.errorMessage = err instanceof Error ? err.message : 'Delete failed.';
    } finally {
      this.cdr.detectChanges();
    }
  }
}
