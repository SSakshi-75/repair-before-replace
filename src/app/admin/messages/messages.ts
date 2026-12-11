import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { StorageService } from '../../core/services/storage.service';
import { AdminApiService } from '../../core/services/admin-api.service';
import { API_CONFIG } from '../../core/constants/api.constants';

interface ContactSubmission {
  _id?: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  status?: 'new' | 'read';
  createdAt?: string;
  submittedAt?: string;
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

const CONTACT_STORAGE_KEY = 'rbr_contact_submissions';
const ESTIMATE_HISTORY_KEY = 'rbr_cost_estimates';

@Component({
  selector: 'app-admin-messages',
  standalone: true,
  templateUrl: './messages.html',
  styleUrl: './messages.css'
})
export class AdminMessagesComponent implements OnInit {
  private readonly storage = inject(StorageService);
  private readonly api = inject(AdminApiService);
  private readonly cdr = inject(ChangeDetectorRef);

  messages: ContactSubmission[] = [];
  estimates: EstimateResult[] = [];
  isLoading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadAll();
  }

  async loadAll(): Promise<void> {
    this.estimates = this.storage.getItem<EstimateResult[]>(ESTIMATE_HISTORY_KEY, []);
    this.isLoading = true;
    this.errorMessage = '';
    try {
      const res = await this.api.request<ContactSubmission[]>(API_CONFIG.endpoints.contact);
      this.messages = res.data || [];
    } catch {
      this.messages = this.storage.getItem<ContactSubmission[]>(CONTACT_STORAGE_KEY, []);
      this.errorMessage = 'Backend offline — showing browser LocalStorage messages.';
    } finally {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  async toggleRead(msg: ContactSubmission): Promise<void> {
    if (!msg._id) return;
    const nextStatus = msg.status === 'read' ? 'new' : 'read';
    try {
      const res = await this.api.request<ContactSubmission>(
        `${API_CONFIG.endpoints.contact}/${msg._id}`,
        { method: 'PATCH', body: JSON.stringify({ status: nextStatus }) }
      );
      if (res.data) {
        this.messages = this.messages.map((m) => (m._id === msg._id ? res.data! : m));
      }
    } catch (err) {
      this.errorMessage = err instanceof Error ? err.message : 'Status update failed.';
    } finally {
      this.cdr.detectChanges();
    }
  }

  async deleteMessage(msg: ContactSubmission, index: number): Promise<void> {
    if (msg._id) {
      try {
        await this.api.request(`${API_CONFIG.endpoints.contact}/${msg._id}`, {
          method: 'DELETE'
        });
        this.messages = this.messages.filter((m) => m._id !== msg._id);
      } catch (err) {
        this.errorMessage = err instanceof Error ? err.message : 'Delete failed.';
      } finally {
        this.cdr.detectChanges();
      }
      return;
    }

    this.messages = this.messages.filter((_, i) => i !== index);
    this.storage.setItem(CONTACT_STORAGE_KEY, this.messages);
  }

  clearEstimates(): void {
    this.estimates = [];
    this.storage.removeItem(ESTIMATE_HISTORY_KEY);
  }
}
