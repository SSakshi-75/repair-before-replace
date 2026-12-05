import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Repair } from '../../../core/models/repair.model';

@Component({
  selector: 'app-repair-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './repair-card.html',
  styleUrl: './repair-card.css'
})
export class RepairCardComponent {
  @Input({ required: true }) repair!: Repair;
  @Input() ctaLabel = 'View Details';
}
