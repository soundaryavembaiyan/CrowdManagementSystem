import { Component, OnDestroy, computed, effect, inject, signal, untracked } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { Subscription, finalize } from 'rxjs';
import { NgxSpinnerComponent, NgxSpinnerService } from 'ngx-spinner';
import { AnalyticsService, Entry } from '../../core/analytics.service';
import { SiteService } from '../../core/site.service';

@Component({
  selector: 'app-entries',
  imports: [TitleCasePipe, NgxSpinnerComponent],
  templateUrl: './entries.html',
  styleUrl: './entries.scss'
})
export class EntriesComponent implements OnDestroy {
  private api = inject(AnalyticsService);
  private site = inject(SiteService);
  private spinner = inject(NgxSpinnerService);
  private loadSub?: Subscription;
  private reqSeq = 0;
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
      if (this.site.selected()) {
        untracked(() => {
          this.page.set(1);
          this.load(true);
        });
      }
    });
  }

  go(p: number) {
    if (p < 1 || p > this.pages() || p === this.page() || this.loading()) return;
    this.page.set(p);
    this.load(true);
  }

  formatTime(ts: number | null): string {
    if (!ts) return '--';
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: this.site.selected()?.timezone
    }).format(ts);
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

  ngOnDestroy() {
    this.loadSub?.unsubscribe();
    this.spinner.hide('entriesSpinner');
  }

  load(force = false) {
    if (!force && this.loading()) return;
    const seq = ++this.reqSeq;
    this.loadSub?.unsubscribe();
    this.loading.set(true);
    this.error.set('');
    this.spinner.show('entriesSpinner');
    this.loadSub = this.api
      .entries(this.api.today(), this.page(), this.size)
      .pipe(finalize(() => { if (this.reqSeq === seq) this.spinner.hide('entriesSpinner'); }))
      .subscribe({
        next: r => {
          this.rows.set(r.rows);
          this.total.set(r.total);
          this.loading.set(false);
        },
        error: e => {
          this.loading.set(false);
          this.rows.set([]);
          this.total.set(0);
          this.error.set(
            e?.status === 0
              ? 'Network error — unable to reach the server.'
              : 'Could not load crowd entries.'
          );
        }
      });
  }
}
