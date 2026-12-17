import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of, delay } from 'rxjs';
import { API_BASE, USE_MOCK } from './config';
import { SiteService } from './site.service';

/**
 * ALIGN WITH SWAGGER: request bodies and response parsing live only in this file.
 * Request bodies below are assumptions (fromUtc/toUtc in epoch ms); adjust `range()`
 * and the normalisers if Swagger says otherwise.
 */
export interface Range { fromUtc: number; toUtc: number; }
export interface Point { t: number; v: number; }
export interface DemoPoint { t: number; male: number; female: number; }
export interface Demographics { series: DemoPoint[]; male: number; female: number; }
export interface Entry { name: string; gender: string; entry: number | null; exit: number | null; dwell: number | null; }
export interface EntriesPage { rows: Entry[]; total: number; }
export interface YesterdayBaseline { fp: number; dp: number; opLast: number; }

const toMs = (v: any): number | null => {
  if (v == null || v === '') return null;
  if (typeof v === 'number') return v < 1e12 ? v * 1000 : v;
  const n = Date.parse(v); return isNaN(n) ? null : n;
};
const firstNum = (o: any, keys: string[]): number => {
  if (typeof o === 'number') return o;
  for (const k of keys) if (typeof o?.[k] === 'number') return o[k];
  if (o && typeof o === 'object') for (const v of Object.values(o)) { const n = firstNum(v, keys); if (!isNaN(n)) return n; }
  return NaN;
};
const list = (r: any): any[] =>
  Array.isArray(r) ? r : r?.data ?? r?.buckets ?? r?.series ?? r?.records ?? r?.entries ?? r?.items ?? r?.results ?? [];

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private http = inject(HttpClient);
  private site = inject(SiteService);
  private yesterdayCache = new Map<string, YesterdayBaseline>();
  private post = (p: string, body: object) =>
    this.http.post<any>(`${API_BASE}/api/analytics/${p}`, { ...body, siteId: this.site.selectedId() });

  getYesterdayCache(key: string): YesterdayBaseline | undefined {
    return this.yesterdayCache.get(key);
  }

  setYesterdayCache(key: string, val: YesterdayBaseline) {
    this.yesterdayCache.set(key, val);
  }

  private tz() { return this.site.selected()?.timezone; }
  today(): Range { return { fromUtc: startOfDay(Date.now(), this.tz()), toUtc: Date.now() }; }
  yesterday(): Range { const t = this.today(); return { fromUtc: startOfDay(t.fromUtc - 36e5, this.tz()), toUtc: Date.now() - 864e5 }; }

  footfall(r: Range): Observable<number> {
    if (USE_MOCK) return of(r.fromUtc === this.today().fromUtc ? 1284 : 1105).pipe(delay(300));
    return this.post('footfall', r).pipe(map(x => firstNum(x, ['footfall', 'count', 'total', 'value'])));
  }

  /** Returns average dwell in minutes. */
  dwell(r: Range): Observable<number> {
    if (USE_MOCK) return of(r.fromUtc === this.today().fromUtc ? 38 : 41).pipe(delay(300));
    return this.post('dwell', r).pipe(map(x => firstNum(x, ['avgDwellMinutes', 'averageDwell', 'avgDwell', 'dwell', 'value'])));
  }

  occupancy(r: Range): Observable<Point[]> {
    if (USE_MOCK) return of(mockSeries(r).map(p => ({ t: p.t, v: p.occ }))).pipe(delay(400));
    return this.post('occupancy', r).pipe(map(x => list(x)
      .map(p => ({ t: toMs(p.utc ?? p.time ?? p.timestamp ?? p.t ?? p.hour ?? p.bucket) ?? 0, v: firstNum(p, ['occupancy', 'count', 'value', 'avg']) }))
      .filter(p => p.t && !isNaN(p.v))));
  }

  demographics(r: Range): Observable<Demographics> {
    if (USE_MOCK) {
      const s = mockSeries(r).map(p => ({ t: p.t, male: p.male, female: p.female }));
      return of(sumDemo(s)).pipe(delay(400));
    }
    return this.post('demographics', r).pipe(map(x => {
      const s: DemoPoint[] = list(x.series ?? x.timeseries ?? x).map((p: any) => ({
        t: toMs(p.utc ?? p.time ?? p.timestamp ?? p.t ?? p.hour ?? p.bucket) ?? 0,
        male: Number(p.male ?? p.Male ?? 0), female: Number(p.female ?? p.Female ?? 0)
      })).filter((p: DemoPoint) => p.t);
      const d = sumDemo(s);
      const m = x?.male ?? x?.pie?.male, f = x?.female ?? x?.pie?.female;
      return { ...d, male: typeof m === 'number' ? m : d.male, female: typeof f === 'number' ? f : d.female };
    }));
  }

  entries(r: Range, page: number, limit: number): Observable<EntriesPage> {
    if (USE_MOCK) return of(mockEntries(page, limit)).pipe(delay(300));
    return this.post('entry-exit', { ...r, pageNumber: page, pageSize: limit }).pipe(map(x => ({
      rows: list(x).map((e: any): Entry => {
        const entry = toMs(e.entryTime ?? e.entry ?? e.entryUtc ?? e.inTime);
        const exit = toMs(e.exitTime ?? e.exit ?? e.exitUtc ?? e.outTime);
        const dw = e.dwellTime ?? e.dwell ?? e.dwellMinutes;
        return {
          name: e.name ?? e.personName ?? e.visitor ?? 'Unknown', gender: e.gender ?? '-', entry, exit,
          //name: e.personName ?? e.name ?? e.visitorName ?? e.visitor ?? 'Unknown',
          dwell: typeof dw === 'number' ? dw : entry && exit ? Math.round((exit - entry) / 60000) : null
        };
      }),
      total: x?.totalRecords ?? x?.total ?? x?.totalCount ?? x?.pagination?.total ?? list(x).length
    })));
  }
}

function startOfDay(ts: number, tz?: string): number {
  if (!tz) { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(ts);
  const g = (t: string) => +p.find(x => x.type === t)!.value;
  return ts - ((g('hour') * 60 + g('minute')) * 60 + g('second')) * 1000 - (ts % 1000);
}

const sumDemo = (s: DemoPoint[]): Demographics => ({
  series: s, male: s.reduce((a, p) => a + p.male, 0), female: s.reduce((a, p) => a + p.female, 0)
});

function mockSeries(r: Range) {
  const out = []; const start = Math.floor(r.fromUtc / 36e5) * 36e5;
  for (let t = start; t <= r.toUtc; t += 36e5) {
    const h = new Date(t).getHours(); const w = Math.max(0, Math.sin(((h - 7) / 14) * Math.PI));
    out.push({ t, occ: Math.round(40 + 260 * w), male: Math.round(20 + 90 * w), female: Math.round(15 + 80 * w) });
  }
  return out;
}
function mockEntries(page: number, limit: number): EntriesPage {
  const names = ['Aarav', 'Meera', 'Karthik', 'Divya', 'Rohan', 'Ananya', 'Vikram', 'Lakshmi'];
  const rows = Array.from({ length: limit }, (_, i) => {
    const n = (page - 1) * limit + i; const entry = Date.now() - (n + 1) * 18 * 6e4;
    const out = n % 5 === 0; const dwell = 12 + (n * 7) % 70;
    return { name: `${names[n % 8]} ${String.fromCharCode(65 + (n % 26))}.`, gender: n % 2 ? 'Female' : 'Male',
      entry, exit: out ? null : entry + dwell * 6e4, dwell: out ? null : dwell };
  });
  return { rows, total: 87 };
}
