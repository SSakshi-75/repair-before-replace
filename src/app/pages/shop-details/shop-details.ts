import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ShopService } from '../../core/services/shop.service';
import { Shop } from '../../core/models/shop.model';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb';

@Component({
  selector: 'app-shop-details',
  standalone: true,
  imports: [RouterLink, BreadcrumbComponent],
  templateUrl: './shop-details.html',
  styleUrl: './shop-details.css'
})
export class ShopDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly shopService = inject(ShopService);

  shop?: Shop;
  notFound = false;

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      if (!id) {
        this.notFound = true;
        return;
      }
      this.shopService.getShopById(id).subscribe((found) => {
        this.shop = found;
        this.notFound = !found;
      });
    });
  }

  getMapUrl(shop: Shop): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${shop.address}, ${shop.city}`
    )}`;
  }
}
