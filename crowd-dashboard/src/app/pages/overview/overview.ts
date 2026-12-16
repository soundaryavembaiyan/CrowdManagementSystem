import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { DatePipe } from '@angular/common';
import { forkJoin } from 'rxjs';
import { AnalyticsService, DemoPoint, Demographics, Point } from '../../core/analytics.service';
import { SocketService } from '../../core/socket.service';
import { SiteService } from '../../core/site.service';
import { ChartComponent } from '../../shared/chart';

@Component({
  selector: 'app-overview',
  imports: [ChartComponent, DatePipe],
  templateUrl: './overview.html',
  styleUrl: './overview.scss'
})
export class OverviewComponent {
  private api = inject(AnalyticsService);
  socket = inject(SocketService);
  private site = inject(SiteService);

  footfall = signal<number | null>(null); footPrev = signal(0);
  dwell = signal<number | null>(null); dwellPrev = signal(0);
  occ = signal<Point[]>([]); demo = signal<Demographics | null>(null);
  error = signal('');
  private snapshot = signal<number | null>(null);

  live = computed(() => this.socket.liveOccupancy() ?? this.snapshot());
  footDelta = computed(() => pct(this.footfall(), this.footPrev()));
  dwellDelta = computed(() => pct(this.dwell(), this.dwellPrev()));
  occLabels = computed(() => this.occ().map(p => hour(p.t, this.site.selected()?.timezone)));
  occData = computed(() => this.occ().map(p => p.v));
  demoSeries = computed<DemoPoint[]>(() => this.demo()?.series ?? []);
  demoLabels = computed(() => this.demoSeries().map(p => hour(p.t, this.site.selected()?.timezone)));
  maleData = computed(() => this.demoSeries().map(p => p.male));
  femaleData = computed(() => this.demoSeries().map(p => p.female));

  constructor() { effect(() => { if (this.site.selectedId()) untracked(() => this.load()); }); }

  delta(n: number) { return `${n >= 0 ? '▲' : '▼'} ${Math.abs(n)}%`; }

  load() {
    this.error.set('');
    const t = this.api.today(), y = this.api.yesterday();
    forkJoin({
      f: this.api.footfall(t), fp: this.api.footfall(y), d: this.api.dwell(t), dp: this.api.dwell(y),
      o: this.api.occupancy(t), g: this.api.demographics(t)
    }).subscribe({
      next: r => {
        this.footfall.set(r.f); this.footPrev.set(r.fp); this.dwell.set(r.d); this.dwellPrev.set(r.dp);
        this.occ.set(r.o); this.demo.set(r.g);
        const last = r.o.at(-1); if (last) this.snapshot.set(last.v);
      },
      error: e => { console.log('API error', e.url, e.status, e.error); this.error.set('Could not load analytics: ' + JSON.stringify(e.error)); }
    });
  }
}
const pct = (a: number | null, b: number) => (a === null || !b ? 0 : Math.round(((a - b) / b) * 100));
const hour = (t: number, timeZone?: string) => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', timeZone });
