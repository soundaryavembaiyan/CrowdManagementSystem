import { Component, OnDestroy, computed, effect, inject, signal, untracked } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Subscription, catchError, finalize, forkJoin, of } from 'rxjs';
import { NgxSpinnerComponent, NgxSpinnerService } from 'ngx-spinner';
import { AnalyticsService, DemoPoint, Demographics, Point } from '../../core/analytics.service';
import { SocketService } from '../../core/socket.service';
import { SiteService } from '../../core/site.service';
import { ChartComponent } from '../../shared/chart';

@Component({
  selector: 'app-overview',
  imports: [ChartComponent, DecimalPipe, NgxSpinnerComponent],
  templateUrl: './overview.html',
  styleUrl: './overview.scss'
})
export class OverviewComponent implements OnDestroy {
  private api = inject(AnalyticsService);
  socket = inject(SocketService);
  private site = inject(SiteService);
  private spinner = inject(NgxSpinnerService);
  private loadSub?: Subscription;
  private reqSeq = 0;

  footfall = signal<number | null>(null);
  footPrev = signal(0);
  dwell = signal<number | null>(null);
  dwellPrev = signal(0);
  occ = signal<Point[]>([]);
  occPrevLast = signal(0);
  demo = signal<Demographics | null>(null);
  loading = signal(false);
  error = signal('');
  private snapshot = signal<number | null>(null);

  live = computed(() => this.socket.occupancyFor(this.site.selectedId()) ?? this.snapshot());
  liveDelta = computed(() => pct(this.live(), this.occPrevLast()));
  footDelta = computed(() => pct(this.footfall(), this.footPrev()));
  dwellDelta = computed(() => pct(this.dwell(), this.dwellPrev()));

  occLabels = computed(() => this.occ().map(p => hour(p.t, this.site.selected()?.timezone)));
  occData = computed(() => this.occ().map(p => p.v));

  demoSeries = computed<DemoPoint[]>(() => this.demo()?.series ?? []);
  demoLabels = computed(() => this.demoSeries().map(p => hour(p.t, this.site.selected()?.timezone)));
  maleData = computed(() => this.demoSeries().map(p => p.male));
  femaleData = computed(() => this.demoSeries().map(p => p.female));

  malePct = computed(() => {
    const m = this.demo()?.male ?? 0;
    const f = this.demo()?.female ?? 0;
    const total = m + f;
    return total ? Math.round((m / total) * 100) : 0;
  });

  femalePct = computed(() => {
    const m = this.demo()?.male ?? 0;
    const f = this.demo()?.female ?? 0;
    const total = m + f;
    return total ? 100 - this.malePct() : 0;
  });

  hasDemoTotals = computed(() => (this.demo()?.male ?? 0) + (this.demo()?.female ?? 0) > 0);

  constructor() {
    effect(() => {
      if (this.site.selected()) untracked(() => this.load(true));
    });
  }

  abs(n: number) {
    return Math.abs(n);
  }

  formatDwell(min: number | null): string {
    if (min === null) return '—';
    const totalSec = Math.max(0, Math.round(min * 60));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}min ${String(s).padStart(2, '0')}sec`;
  }

  ngOnDestroy() {
    this.loadSub?.unsubscribe();
    this.spinner.hide('overviewSpinner');
  }

  load(force = false) {
    if (!force && this.loading()) return;
    const siteId = this.site.selectedId();
    if (!siteId) return;

    const seq = ++this.reqSeq;
    this.loadSub?.unsubscribe();
    this.loading.set(true);
    this.error.set('');
    this.spinner.show('overviewSpinner');

    const t = this.api.today();
    const cacheKey = `${siteId}:${t.fromUtc}`;
    const cached = this.api.getYesterdayCache(cacheKey);
    const y = this.api.yesterday();

    this.loadSub = forkJoin({
      f: this.api.footfall(t),
      fp: cached ? of(cached.fp) : this.api.footfall(y).pipe(catchError(() => of(0))),
      d: this.api.dwell(t),
      dp: cached ? of(cached.dp) : this.api.dwell(y).pipe(catchError(() => of(0))),
      o: this.api.occupancy(t),
      opLast: cached
        ? of(cached.opLast)
        : this.api.occupancy(y).pipe(catchError(() => of([] as Point[]))),
      g: this.api.demographics(t)
    })
      .pipe(
        finalize(() => {
          if (this.reqSeq === seq) {
            this.loading.set(false);
            this.spinner.hide('overviewSpinner');
          }
        })
      )
      .subscribe({
        next: r => {
          const opLast = typeof r.opLast === 'number' ? r.opLast : (r.opLast.at(-1)?.v ?? 0);
          if (!cached) {
            this.api.setYesterdayCache(cacheKey, { fp: r.fp, dp: r.dp, opLast });
          }
          this.footfall.set(r.f);
          this.footPrev.set(r.fp);
          this.dwell.set(r.d);
          this.dwellPrev.set(r.dp);
          this.occ.set(r.o);
          this.occPrevLast.set(opLast);
          this.demo.set(r.g);
          const last = r.o.at(-1);
          this.snapshot.set(last ? Math.round(last.v) : null);
        },
        error: e => {
          this.error.set(
            e?.status === 0
              ? 'Network error — unable to reach the analytics server.'
              : 'Could not load overview analytics.'
          );
        }
      });
  }
}

const pct = (a: number | null, b: number) => (a === null || !b ? 0 : Math.round(((a - b) / b) * 100));
const hour = (t: number, timeZone?: string) =>
  new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone });
