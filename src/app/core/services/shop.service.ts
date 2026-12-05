import { Injectable } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { Shop } from '../models/shop.model';
import shopsJson from '../../../../public/data/shops.json';

@Injectable({
  providedIn: 'root'
})
export class ShopService {
  private readonly shopsData = shopsJson as Shop[];

  getShops(): Observable<Shop[]> {
    return of(this.shopsData);
  }

  getShopById(id: number): Observable<Shop | undefined> {
    return this.getShops().pipe(map((shops) => shops.find((s) => s.id === id)));
  }

  getCities(): Observable<string[]> {
    return this.getShops().pipe(
      map((shops) => Array.from(new Set(shops.map((s) => s.city))).sort())
    );
  }
}
