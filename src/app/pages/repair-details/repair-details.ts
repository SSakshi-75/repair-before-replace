import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RepairService } from '../../core/services/repair.service';
import { Repair } from '../../core/models/repair.model';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb';
import { RepairCardComponent } from '../../shared/components/repair-card/repair-card';

@Component({
  selector: 'app-repair-details',
  standalone: true,
  imports: [RouterLink, BreadcrumbComponent, RepairCardComponent],
  templateUrl: './repair-details.html',
  styleUrl: './repair-details.css'
})
export class RepairDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly repairService = inject(RepairService);

  repair?: Repair;
  relatedRepairs: Repair[] = [];
  isSaved = false;
  notFound = false;

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      if (!id) {
        this.notFound = true;
        return;
      }

      this.repairService.getRepairById(id).subscribe((found) => {
        this.repair = found;
        this.notFound = !found;
        if (found) {
          this.isSaved = this.repairService.isRepairSaved(found.id);
          this.repairService.getRelatedRepairs(found, 3).subscribe((related) => {
            this.relatedRepairs = related;
          });
        }
      });
    });
  }

  toggleSave(): void {
    if (!this.repair) return;
    this.isSaved = this.repairService.toggleSavedRepair(this.repair.id);
  }
}
