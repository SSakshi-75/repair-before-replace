import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, PLATFORM_ID, ViewChild, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { RepairService } from '../../core/services/repair.service';
import { ShopService } from '../../core/services/shop.service';
import { Category } from '../../core/models/category.model';
import { Repair } from '../../core/models/repair.model';
import { Shop } from '../../core/models/shop.model';
import { CategoryCardComponent } from '../../shared/components/category-card/category-card';
import { RepairCardComponent } from '../../shared/components/repair-card/repair-card';
import { ShopCardComponent } from '../../shared/components/shop-card/shop-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    CategoryCardComponent,
    RepairCardComponent,
    ShopCardComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly repairService = inject(RepairService);
  private readonly shopService = inject(ShopService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly hostRef = inject(ElementRef<HTMLElement>);

  @ViewChild('whySection') whySection?: ElementRef<HTMLElement>;
  private observer?: IntersectionObserver;
  private revealObserver?: IntersectionObserver;

  searchQuery = '';
  shopCity = '';
  shopCategory = '';

  readonly searchExamples: string[] = [
    'Mobile screen broken',
    'Laptop not charging',
    'Washing machine not working',
    'Furniture damage'
  ];

  categories: Category[] = [];
  popularRepairs: Repair[] = [];
  featuredShops: Shop[] = [];
  cities: string[] = [];
  activeGuideIndex = 0;
  isWhyFanned = false;

  ngOnInit(): void {
    this.repairService.getCategories().subscribe((cats) => {
      this.categories = cats.slice(0, 4);
    });

    this.repairService.getPopularRepairs(3).subscribe((repairs) => {
      this.popularRepairs = repairs;
    });

    this.shopService.getShops().subscribe((shops) => {
      this.featuredShops = shops.slice(0, 3);
    });

    this.shopService.getCities().subscribe((cities) => {
      this.cities = cities;
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const revealEls = this.hostRef.nativeElement.querySelectorAll('.rbr-reveal');

    if (typeof IntersectionObserver === 'undefined') {
      this.isWhyFanned = true;
      revealEls.forEach((el: Element) => el.classList.add('is-visible'));
      return;
    }

    if (this.whySection) {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            this.isWhyFanned = entry.isIntersecting;
          }
        },
        { threshold: 0.25 }
      );
      this.observer.observe(this.whySection.nativeElement);
    }

    this.revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.revealObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el: Element) => this.revealObserver?.observe(el));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.revealObserver?.disconnect();
  }

  onSearch(): void {
    const q = this.searchQuery.trim();
    this.router.navigate(['/repairs'], q ? { queryParams: { q } } : {});
  }

  selectExample(example: string): void {
    this.searchQuery = example;
    this.onSearch();
  }

  setActiveGuide(index: number): void {
    this.activeGuideIndex = index;
  }

  onFindShops(): void {
    const queryParams: Record<string, string> = {};
    if (this.shopCity.trim()) queryParams['city'] = this.shopCity.trim();
    if (this.shopCategory) queryParams['category'] = this.shopCategory;
    this.router.navigate(['/repair-shops'], { queryParams });
  }
}

