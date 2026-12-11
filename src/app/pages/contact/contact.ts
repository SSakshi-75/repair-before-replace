import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb';
import { StorageService } from '../../core/services/storage.service';
import { API_CONFIG } from '../../core/constants/api.constants';

interface ContactSubmission {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const CONTACT_STORAGE_KEY = 'rbr_contact_submissions';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, BreadcrumbComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly storage = inject(StorageService);
  private readonly cdr = inject(ChangeDetectorRef);

  contactForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  submitted = false;
  saving = false;
  successMessage = '';
  errorMessage = '';
  savedSubmissions: ContactSubmission[] = [];

  ngOnInit(): void {
    this.savedSubmissions = this.storage.getItem<ContactSubmission[]>(CONTACT_STORAGE_KEY, []);
  }

  async onSubmit(): Promise<void> {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    if (this.contactForm.invalid || this.saving) return;

    this.saving = true;
    const raw = this.contactForm.getRawValue();
    const payload = {
      fullName: raw.fullName.trim(),
      email: raw.email.trim(),
      subject: raw.subject.trim(),
      message: raw.message.trim()
    };

    let savedToServer = false;
    try {
      const res = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.contact}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      savedToServer = res.ok;
    } catch {
      savedToServer = false;
    }

    const entry: ContactSubmission = {
      ...payload,
      submittedAt: new Date().toLocaleString()
    };

    this.savedSubmissions = [entry, ...this.savedSubmissions].slice(0, 10);
    this.storage.setItem(CONTACT_STORAGE_KEY, this.savedSubmissions);

    this.saving = false;
    this.successMessage = savedToServer
      ? 'Thank you! Your message has been sent and saved in MongoDB.'
      : 'Thank you! Your message has been saved locally in your browser (backend offline).';
    this.submitted = false;
    this.contactForm.reset();
    this.cdr.detectChanges();
  }
}
