import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb';

interface RecyclingCategory {
  title: string;
  icon: string;
  summary: string;
  steps: string[];
}

@Component({
  selector: 'app-recycling',
  standalone: true,
  imports: [RouterLink, BreadcrumbComponent],
  templateUrl: './recycling.html',
  styleUrl: './recycling.css'
})
export class RecyclingComponent {
  readonly categories: RecyclingCategory[] = [
    {
      title: 'Electronic Waste',
      icon: 'bi-motherboard',
      summary: 'Phones, laptops, circuit boards, and cables contain heavy metals and recoverable materials.',
      steps: [
        'Do not throw electronic devices into general household waste.',
        'Back up and factory-reset personal data before disposal.',
        'Use authorized e-waste collection or recycling channels.',
        'Follow local municipal disposal regulations.'
      ]
    },
    {
      title: 'Batteries',
      icon: 'bi-battery-charging',
      summary: 'Lithium-ion, NiMH, and lead batteries pose fire and chemical risks if crushed in trash.',
      steps: [
        'Tape over exposed battery terminals with non-conductive tape.',
        'Never puncture or incinerate swollen or damaged batteries.',
        'Drop batteries at designated retail or e-waste battery bins.'
      ]
    },
    {
      title: 'Plastic',
      icon: 'bi-recycle',
      summary: 'Sorting and cleaning rigid plastics improves recycling quality and reduces landfill burden.',
      steps: [
        'Rinse food or oil residue from containers before recycling.',
        'Check resin codes (#1 PET, #2 HDPE, #5 PP) accepted locally.',
        'Reuse sturdy containers or keep clean packaging dry.'
      ]
    },
    {
      title: 'Metal',
      icon: 'bi-nut',
      summary: 'Aluminum, steel, copper wires, and hardware can be melted down and reused repeatedly.',
      steps: [
        'Separate metal brackets, screws, and frames from non-metal parts.',
        'Keep scrap metal dry and free of hazardous coatings.',
        'Deliver larger metal scraps to authorized scrap recyclers.'
      ]
    },
    {
      title: 'Household Appliances',
      icon: 'bi-house-gear',
      summary: 'Refrigerators, washing machines, and ACs require specialized refrigerant and metal recovery.',
      steps: [
        'Check manufacturer take-back or exchange programs first.',
        'Never cut refrigerator cooling coils yourself due to refrigerant gases.',
        'Use certified appliance recyclers for safe dismantling.'
      ]
    },
    {
      title: 'Other Recyclable Materials',
      icon: 'bi-box-seam',
      summary: 'Cardboard packaging, glass, and untreated wood can often be reused or recycled locally.',
      steps: [
        'Flatten clean cardboard boxes to save collection space.',
        'Donate usable spare parts, cables, or tools to community repair groups.',
        'Separate broken glass safely before recycling.'
      ]
    }
  ];
}
