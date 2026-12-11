import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { API_CONFIG } from '../../core/constants/api.constants';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent implements OnInit {
  private readonly rememberedEmailKey = 'rbr_remembered_email';
  private readonly router = inject(Router);

  protected readonly showPassword = signal(false);
  protected readonly isSubmitting = signal(false);
  protected readonly alertType = signal<'error' | 'success' | ''>('');
  protected readonly alertMessage = signal('');

  readonly loginForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(6)]
    }),
    rememberMe: new FormControl(false, {
      nonNullable: true
    })
  });

  ngOnInit(): void {
    const savedEmail = localStorage.getItem(this.rememberedEmailKey);
    if (savedEmail) {
      this.loginForm.patchValue({
        email: savedEmail,
        rememberMe: true
      });
    }
  }

  togglePassword(): void {
    this.showPassword.update((current) => !current);
  }

  private setAlert(type: 'error' | 'success', message: string): void {
    this.alertType.set(type);
    this.alertMessage.set(message);
  }

  async onLogin(): Promise<void> {
    const emailControl = this.loginForm.controls.email;
    const passwordControl = this.loginForm.controls.password;
    const rememberMeValue = this.loginForm.controls.rememberMe.value;

    const trimmedEmail = emailControl.value.trim().toLowerCase();
    const passwordValue = passwordControl.value;

    emailControl.setValue(trimmedEmail);

    if (!trimmedEmail) {
      emailControl.markAsTouched();
      this.setAlert('error', 'Please enter your email address.');
      return;
    }

    if (emailControl.invalid) {
      emailControl.markAsTouched();
      this.setAlert('error', 'Please enter a valid email address.');
      return;
    }

    if (!passwordValue || passwordValue.length < 6) {
      passwordControl.markAsTouched();
      this.setAlert('error', 'Password kam se kam 6 characters ka hona chahiye.');
      return;
    }

    if (rememberMeValue) {
      localStorage.setItem(this.rememberedEmailKey, trimmedEmail);
    } else {
      localStorage.removeItem(this.rememberedEmailKey);
    }

    this.isSubmitting.set(true);
    this.setAlert('success', '');

    try {
      const response = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.adminLogin}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: trimmedEmail,
          password: passwordValue
        })
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success || !data?.admin) {
        this.setAlert('error', data?.message || 'Invalid email or password.');
        return;
      }

      sessionStorage.setItem('rbr_admin_user', JSON.stringify(data.admin));
      this.setAlert('success', `Welcome back, ${data.admin.name || data.admin.email}!`);
      await this.router.navigate(['/admin']);
    } catch {
      this.setAlert(
        'error',
        'Backend server (http://localhost:5000) se connect nahi ho paya. Kripya backend start karein.'
      );
    } finally {
      this.isSubmitting.set(false);
    }
  }

  onForgotPassword(event: Event): void {
    event.preventDefault();
    this.setAlert(
      'success',
      'Password reset flow Node/MongoDB backend API connect hone ke baad kaam karega.'
    );
  }

  onSignupClick(event: Event): void {
    event.preventDefault();
    this.setAlert(
      'success',
      'Naya admin create karne ke liye POST /api/admin/register endpoint use karein.'
    );
  }
}
