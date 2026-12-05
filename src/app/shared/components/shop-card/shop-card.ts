import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Shop } from '../../../core/models/shop.model';

@Component({
  selector: 'app-shop-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './shop-card.html',
  styleUrl: './shop-card.css'
})
export class ShopCardComponent {
  @Input({ required: true }) shop!: Shop;
}
