import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { AnalyticsService, Entry } from '../../core/analytics.service';
import { SiteService } from '../../core/site.service';

@Component({
  selector: 'app-entries',
  imports: [DatePipe, TitleCasePipe],
  templateUrl: './entries.html',
  styleUrl: './entries.scss'
})
export class EntriesComponent {
  private api = inject(AnalyticsService);
  private site = inject(SiteService);
  readonly size = 10;

  rows = signal<Entry[]>([]);
  total = signal(0);
  page = signal(1);
  loading = signal(false);
  error = signal('');

  pages = computed(() => Math.max(1, Math.ceil(this.total() / this.size)));

  pagerItems = computed<(number | '...')[]>(() => {
    const total = this.pages();
    const cur = this.page();
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
    if (cur <= 3) return [1, 2, 3, '...', total];
    if (cur >= total - 2) return [1, '...', total - 2, total - 1, total];
    return [1, '...', cur - 1, cur, cur + 1, '...', total];
  });

  constructor() {
    effect(() => {
      if (this.site.selectedId()) {
        untracked(() => {
          this.page.set(1);
          this.load();
        });
      }
    });
  }

  go(p: number) {
    if (p < 1 || p > this.pages() || p === this.page() || this.loading()) return;
    this.page.set(p);
    this.load();
  }

  initialFor(name: string): string {
    const cleaned = (name ?? '').trim().replace(/^(mr|mrs|ms|miss|dr|prof)\.?\s+/i, '');
    const ch = (cleaned || name || '?').trim().charAt(0).toUpperCase();
    return ch || '?';
  }

  formatDwell(dwell: number | null): string {
    if (dwell === null || isNaN(dwell)) return '--';
    const mins = Math.max(0, Math.round(dwell));
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  load() {
    this.loading.set(true);
    this.error.set('');
    this.api.entries(this.api.today(), this.page(), this.size).subscribe({
      next: r => {
        this.rows.set(r.rows);
        this.total.set(r.total);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Could not load entries.');
      }
    });
  }
}
