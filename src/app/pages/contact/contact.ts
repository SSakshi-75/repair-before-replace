import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb';
import { StorageService } from '../../core/services/storage.service';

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

  contactForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });

  submitted = false;
  successMessage = '';
  savedSubmissions: ContactSubmission[] = [];

  ngOnInit(): void {
    this.savedSubmissions = this.storage.getItem<ContactSubmission[]>(CONTACT_STORAGE_KEY, []);
  }

  onSubmit(): void {
    this.submitted = true;
    this.successMessage = '';

    if (this.contactForm.invalid) return;

    const raw = this.contactForm.getRawValue();
    const entry: ContactSubmission = {
      ...raw,
      submittedAt: new Date().toLocaleString()
    };

    this.savedSubmissions = [entry, ...this.savedSubmissions].slice(0, 5);
    this.storage.setItem(CONTACT_STORAGE_KEY, this.savedSubmissions);

    this.successMessage =
      'Thank you! Your message has been saved locally in your browser (demo mode — no real email was sent).';
    this.submitted = false;
    this.contactForm.reset();
  }
}
