import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE, USE_MOCK } from './config';

export interface Site { siteId: string; name: string; timezone?: string; city?: string; country?: string; }
const KEY = 'cms_site';

@Injectable({ providedIn: 'root' })
export class SiteService {
  private http = inject(HttpClient);
  readonly sites = signal<Site[]>([]);
  readonly selectedId = signal<string | null>(sessionStorage.getItem(KEY));
  readonly selected = computed(() => this.sites().find(s => s.siteId === this.selectedId()) ?? null);
  readonly loading = signal(false);
  readonly error = signal('');

  load() {
    this.error.set('');
    if (USE_MOCK) {
      this.sites.set([{ siteId: 'MOCK', name: 'Sample site', timezone: 'Asia/Dubai' }]);
      this.select('MOCK');
      return;
    }
    this.loading.set(true);
    this.http.get<any>(`${API_BASE}/api/sites`).subscribe({
      next: r => {
        const list: Site[] = Array.isArray(r) ? r : r?.data ?? r?.sites ?? [];
        this.sites.set(list);
        this.loading.set(false);
        if (!list.some(s => s.siteId === this.selectedId())) {
          this.select(list[0]?.siteId ?? null);
        }
      },
      error: e => {
        this.loading.set(false);
        this.error.set(
          e?.status === 0
            ? 'Cannot reach the server to load sites. Check your connection.'
            : 'Could not load sites.'
        );
      }
    });
  }

  select(id: string | null) {
    if (id) sessionStorage.setItem(KEY, id); else sessionStorage.removeItem(KEY);
    this.selectedId.set(id);
  }
}
