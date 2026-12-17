import {
  SiteService
} from "./chunk-5BPRHDYR.js";
import {
  API_BASE,
  HttpClient,
  Injectable,
  USE_MOCK,
  __spreadProps,
  __spreadValues,
  delay,
  inject,
  map,
  of,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-MX3NPXBE.js";

// src/app/core/analytics.service.ts
var toMs = (v) => {
  if (v == null || v === "")
    return null;
  if (typeof v === "number")
    return v < 1e12 ? v * 1e3 : v;
  const n = Date.parse(v);
  return isNaN(n) ? null : n;
};
var firstNum = (o, keys) => {
  if (typeof o === "number")
    return o;
  for (const k of keys)
    if (typeof o?.[k] === "number")
      return o[k];
  if (o && typeof o === "object")
    for (const v of Object.values(o)) {
      const n = firstNum(v, keys);
      if (!isNaN(n))
        return n;
    }
  return NaN;
};
var list = (r) => Array.isArray(r) ? r : r?.data ?? r?.buckets ?? r?.series ?? r?.records ?? r?.entries ?? r?.items ?? r?.results ?? [];
var AnalyticsService = class _AnalyticsService {
  http = inject(HttpClient);
  site = inject(SiteService);
  yesterdayCache = /* @__PURE__ */ new Map();
  post = (p, body) => this.http.post(`${API_BASE}/api/analytics/${p}`, __spreadProps(__spreadValues({}, body), { siteId: this.site.selectedId() }));
  getYesterdayCache(key) {
    return this.yesterdayCache.get(key);
  }
  setYesterdayCache(key, val) {
    this.yesterdayCache.set(key, val);
  }
  tz() {
    return this.site.selected()?.timezone;
  }
  today() {
    return { fromUtc: startOfDay(Date.now(), this.tz()), toUtc: Date.now() };
  }
  yesterday() {
    const t = this.today();
    return { fromUtc: startOfDay(t.fromUtc - 36e5, this.tz()), toUtc: Date.now() - 864e5 };
  }
  footfall(r) {
    if (USE_MOCK)
      return of(r.fromUtc === this.today().fromUtc ? 1284 : 1105).pipe(delay(300));
    return this.post("footfall", r).pipe(map((x) => firstNum(x, ["footfall", "count", "total", "value"])));
  }
  /** Returns average dwell in minutes. */
  dwell(r) {
    if (USE_MOCK)
      return of(r.fromUtc === this.today().fromUtc ? 38 : 41).pipe(delay(300));
    return this.post("dwell", r).pipe(map((x) => firstNum(x, ["avgDwellMinutes", "averageDwell", "avgDwell", "dwell", "value"])));
  }
  occupancy(r) {
    if (USE_MOCK)
      return of(mockSeries(r).map((p) => ({ t: p.t, v: p.occ }))).pipe(delay(400));
    return this.post("occupancy", r).pipe(map((x) => list(x).map((p) => ({ t: toMs(p.utc ?? p.time ?? p.timestamp ?? p.t ?? p.hour ?? p.bucket) ?? 0, v: firstNum(p, ["occupancy", "count", "value", "avg"]) })).filter((p) => p.t && !isNaN(p.v))));
  }
  demographics(r) {
    if (USE_MOCK) {
      const s = mockSeries(r).map((p) => ({ t: p.t, male: p.male, female: p.female }));
      return of(sumDemo(s)).pipe(delay(400));
    }
    return this.post("demographics", r).pipe(map((x) => {
      const s = list(x.series ?? x.timeseries ?? x).map((p) => ({
        t: toMs(p.utc ?? p.time ?? p.timestamp ?? p.t ?? p.hour ?? p.bucket) ?? 0,
        male: Number(p.male ?? p.Male ?? 0),
        female: Number(p.female ?? p.Female ?? 0)
      })).filter((p) => p.t);
      const d = sumDemo(s);
      const m = x?.male ?? x?.pie?.male, f = x?.female ?? x?.pie?.female;
      return __spreadProps(__spreadValues({}, d), { male: typeof m === "number" ? m : d.male, female: typeof f === "number" ? f : d.female });
    }));
  }
  entries(r, page, limit) {
    if (USE_MOCK)
      return of(mockEntries(page, limit)).pipe(delay(300));
    return this.post("entry-exit", __spreadProps(__spreadValues({}, r), { pageNumber: page, pageSize: limit })).pipe(map((x) => ({
      rows: list(x).map((e) => {
        const entry = toMs(e.entryTime ?? e.entry ?? e.entryUtc ?? e.inTime);
        const exit = toMs(e.exitTime ?? e.exit ?? e.exitUtc ?? e.outTime);
        const dw = e.dwellTime ?? e.dwell ?? e.dwellMinutes;
        return {
          name: e.name ?? e.personName ?? e.visitor ?? "Unknown",
          gender: e.gender ?? "-",
          entry,
          exit,
          //name: e.personName ?? e.name ?? e.visitorName ?? e.visitor ?? 'Unknown',
          dwell: typeof dw === "number" ? dw : entry && exit ? Math.round((exit - entry) / 6e4) : null
        };
      }),
      total: x?.totalRecords ?? x?.total ?? x?.totalCount ?? x?.pagination?.total ?? list(x).length
    })));
  }
  static \u0275fac = function AnalyticsService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AnalyticsService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AnalyticsService, factory: _AnalyticsService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AnalyticsService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
function startOfDay(ts, tz) {
  if (!tz) {
    const d = new Date(ts);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hourCycle: "h23", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(ts);
  const g = (t) => +p.find((x) => x.type === t).value;
  return ts - ((g("hour") * 60 + g("minute")) * 60 + g("second")) * 1e3 - ts % 1e3;
}
var sumDemo = (s) => ({
  series: s,
  male: s.reduce((a, p) => a + p.male, 0),
  female: s.reduce((a, p) => a + p.female, 0)
});
function mockSeries(r) {
  const out = [];
  const start = Math.floor(r.fromUtc / 36e5) * 36e5;
  for (let t = start; t <= r.toUtc; t += 36e5) {
    const h = new Date(t).getHours();
    const w = Math.max(0, Math.sin((h - 7) / 14 * Math.PI));
    out.push({ t, occ: Math.round(40 + 260 * w), male: Math.round(20 + 90 * w), female: Math.round(15 + 80 * w) });
  }
  return out;
}
function mockEntries(page, limit) {
  const names = ["Aarav", "Meera", "Karthik", "Divya", "Rohan", "Ananya", "Vikram", "Lakshmi"];
  const rows = Array.from({ length: limit }, (_, i) => {
    const n = (page - 1) * limit + i;
    const entry = Date.now() - (n + 1) * 18 * 6e4;
    const out = n % 5 === 0;
    const dwell = 12 + n * 7 % 70;
    return {
      name: `${names[n % 8]} ${String.fromCharCode(65 + n % 26)}.`,
      gender: n % 2 ? "Female" : "Male",
      entry,
      exit: out ? null : entry + dwell * 6e4,
      dwell: out ? null : dwell
    };
  });
  return { rows, total: 87 };
}

export {
  AnalyticsService
};
//# sourceMappingURL=chunk-BKGOI32I.js.map
