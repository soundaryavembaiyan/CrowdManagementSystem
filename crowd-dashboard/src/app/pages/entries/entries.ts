import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AnalyticsService, Entry } from '../../core/analytics.service';
import { SiteService } from '../../core/site.service';

@Component({
  selector: 'app-entries',
  imports: [DatePipe],
  templateUrl: './entries.html',
  styleUrl: './entries.scss'
})
export class EntriesComponent {
  private api = inject(AnalyticsService);
  private site = inject(SiteService);
  readonly size = 10;
  rows = signal<Entry[]>([]); total = signal(0); page = signal(1);
  loading = signal(false); error = signal('');
  pages = computed(() => Math.max(1, Math.ceil(this.total() / this.size)));

  constructor() { effect(() => { if (this.site.selectedId()) untracked(() => { this.page.set(1); this.load(); }); }); }

  go(p: number) { this.page.set(p); this.load(); }

  load() {
    this.loading.set(true); this.error.set('');
    this.api.entries(this.api.today(), this.page(), this.size).subscribe({
      next: r => { this.rows.set(r.rows); this.total.set(r.total); this.loading.set(false); },
      error: () => { this.loading.set(false); this.error.set('Could not load entries.'); }
    });
  }
}
