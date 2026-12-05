import { Injectable, inject } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { Repair } from '../models/repair.model';
import { Category } from '../models/category.model';
import { StorageService } from './storage.service';
import repairsJson from '../../../../public/data/repairs.json';
import categoriesJson from '../../../../public/data/categories.json';

const SAVED_REPAIRS_KEY = 'rbr_saved_repairs';

@Injectable({
  providedIn: 'root'
})
export class RepairService {
  private readonly storage = inject(StorageService);

  private readonly repairsData = repairsJson as Repair[];
  private readonly categoriesData = categoriesJson as Category[];

  getRepairs(): Observable<Repair[]> {
    return of(this.repairsData);
  }

  getPopularRepairs(limit = 4): Observable<Repair[]> {
    return this.getRepairs().pipe(
      map((repairs) => {
        const popular = repairs.filter((r) => r.popular);
        return (popular.length ? popular : repairs).slice(0, limit);
      })
    );
  }

  getRepairById(id: number): Observable<Repair | undefined> {
    return this.getRepairs().pipe(map((repairs) => repairs.find((r) => r.id === id)));
  }

  getRelatedRepairs(repair: Repair, limit = 3): Observable<Repair[]> {
    return this.getRepairs().pipe(
      map((repairs) =>
        repairs
          .filter((r) => r.id !== repair.id && r.category === repair.category)
          .concat(repairs.filter((r) => r.id !== repair.id && r.category !== repair.category))
          .slice(0, limit)
      )
    );
  }

  getCategories(): Observable<Category[]> {
    return of(this.categoriesData);
  }

  getSavedRepairIds(): number[] {
    return this.storage.getItem<number[]>(SAVED_REPAIRS_KEY, []);
  }

  isRepairSaved(id: number): boolean {
    return this.getSavedRepairIds().includes(id);
  }

  toggleSavedRepair(id: number): boolean {
    const saved = this.getSavedRepairIds();
    const exists = saved.includes(id);
    const updated = exists ? saved.filter((item) => item !== id) : [...saved, id];
    this.storage.setItem(SAVED_REPAIRS_KEY, updated);
    return !exists;
  }
}
