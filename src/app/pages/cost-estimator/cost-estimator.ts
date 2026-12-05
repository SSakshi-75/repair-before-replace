import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb';
import { StorageService } from '../../core/services/storage.service';

interface ProblemOption {
  label: string;
  minCost: number;
  maxCost: number;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  duration: string;
}

interface EstimateResult {
  category: string;
  productType: string;
  problem: string;
  age: string;
  minCost: number;
  maxCost: number;
  difficulty: string;
  duration: string;
}

const ESTIMATE_HISTORY_KEY = 'rbr_cost_estimates';

@Component({
  selector: 'app-cost-estimator',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, BreadcrumbComponent],
  templateUrl: './cost-estimator.html',
  styleUrl: './cost-estimator.css'
})
export class CostEstimatorComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly storage = inject(StorageService);

  readonly categoryProblems: Record<string, { types: string[]; problems: ProblemOption[] }> = {
    'Mobile Phone': {
      types: ['Smartphone', 'Feature Phone', 'Tablet'],
      problems: [
        { label: 'Broken Screen', minCost: 1500, maxCost: 5500, difficulty: 'Medium', duration: '1–2 hours' },
        { label: 'Battery Replacement', minCost: 900, maxCost: 2800, difficulty: 'Medium', duration: '45–90 mins' },
        { label: 'Charging Port Issue', minCost: 500, maxCost: 1600, difficulty: 'Easy', duration: '30–60 mins' },
        { label: 'Speaker / Mic Fault', minCost: 600, maxCost: 1800, difficulty: 'Medium', duration: '1 hour' }
      ]
    },
    Laptop: {
      types: ['Windows Laptop', 'MacBook', 'Chromebook'],
      problems: [
        { label: 'Not Charging / DC Jack', minCost: 600, maxCost: 3000, difficulty: 'Easy', duration: '30–60 mins' },
        { label: 'Battery Replacement', minCost: 2200, maxCost: 5200, difficulty: 'Medium', duration: '45–60 mins' },
        { label: 'Keyboard / Trackpad Issue', minCost: 1400, maxCost: 4200, difficulty: 'Medium', duration: '1–2 hours' },
        { label: 'Display / Hinge Damage', minCost: 3500, maxCost: 9500, difficulty: 'Advanced', duration: '2–4 hours' }
      ]
    },
    'Home Appliance': {
      types: ['Washing Machine', 'Refrigerator', 'Ceiling Fan', 'Microwave'],
      problems: [
        { label: 'Drain / Filter Blockage', minCost: 300, maxCost: 1500, difficulty: 'Easy', duration: '30–45 mins' },
        { label: 'Thermostat / Sensor Fault', minCost: 900, maxCost: 2800, difficulty: 'Medium', duration: '1–2 hours' },
        { label: 'Motor / Capacitor Issue', minCost: 600, maxCost: 3500, difficulty: 'Advanced', duration: '1–3 hours' },
        { label: 'Door Gasket / Seal Wear', minCost: 700, maxCost: 2200, difficulty: 'Easy', duration: '45 mins' }
      ]
    },
    Furniture: {
      types: ['Wooden Chair', 'Dining Table', 'Wardrobe / Cabinet', 'Sofa Frame'],
      problems: [
        { label: 'Loose Joint / Wobbly Leg', minCost: 200, maxCost: 700, difficulty: 'Easy', duration: '45 mins' },
        { label: 'Broken Hinge / Drawer Channel', minCost: 350, maxCost: 1200, difficulty: 'Easy', duration: '30–60 mins' },
        { label: 'Surface Scratch / Refinishing', minCost: 800, maxCost: 3000, difficulty: 'Medium', duration: '2–4 hours' }
      ]
    },
    'Kitchen Appliance': {
      types: ['Mixer Grinder', 'Electric Kettle', 'Toaster', 'Induction Cooktop'],
      problems: [
        { label: 'Coupler / Blade Replacement', minCost: 150, maxCost: 600, difficulty: 'Easy', duration: '20–30 mins' },
        { label: 'Heating Element / Switch Fault', minCost: 450, maxCost: 1600, difficulty: 'Medium', duration: '1 hour' },
        { label: 'Power Cord Replacement', minCost: 250, maxCost: 700, difficulty: 'Medium', duration: '30 mins' }
      ]
    }
  };

  readonly categories = Object.keys(this.categoryProblems);

  estimatorForm = this.fb.nonNullable.group({
    category: ['', Validators.required],
    productType: ['', Validators.required],
    problemType: ['', Validators.required],
    productAge: ['1-3 years']
  });

  productTypes: string[] = [];
  problemOptions: ProblemOption[] = [];
  result?: EstimateResult;
  recentEstimates: EstimateResult[] = [];
  submitted = false;

  ngOnInit(): void {
    this.recentEstimates = this.storage.getItem<EstimateResult[]>(ESTIMATE_HISTORY_KEY, []);

    this.estimatorForm.controls.category.valueChanges.subscribe((cat) => {
      const config = this.categoryProblems[cat];
      this.productTypes = config ? config.types : [];
      this.problemOptions = config ? config.problems : [];
      this.estimatorForm.patchValue({ productType: '', problemType: '' });
      this.result = undefined;
    });
  }

  onCalculate(): void {
    this.submitted = true;
    if (this.estimatorForm.invalid) return;

    const { category, productType, problemType, productAge } = this.estimatorForm.getRawValue();
    const option = this.problemOptions.find((p) => p.label === problemType);
    if (!option) return;

    const ageMultiplier = productAge === '3+ years' ? 1.15 : productAge === 'Under 1 year' ? 0.95 : 1;

    this.result = {
      category,
      productType,
      problem: option.label,
      age: productAge || 'Not specified',
      minCost: Math.round((option.minCost * ageMultiplier) / 50) * 50,
      maxCost: Math.round((option.maxCost * ageMultiplier) / 50) * 50,
      difficulty: option.difficulty,
      duration: option.duration
    };

    this.recentEstimates = [this.result, ...this.recentEstimates].slice(0, 4);
    this.storage.setItem(ESTIMATE_HISTORY_KEY, this.recentEstimates);
  }

  onReset(): void {
    this.submitted = false;
    this.result = undefined;
    this.productTypes = [];
    this.problemOptions = [];
    this.estimatorForm.reset({
      category: '',
      productType: '',
      problemType: '',
      productAge: '1-3 years'
    });
  }
}
