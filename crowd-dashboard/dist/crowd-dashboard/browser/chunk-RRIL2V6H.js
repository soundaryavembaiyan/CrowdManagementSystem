import {
  API_BASE,
  HttpClient,
  Injectable,
  USE_MOCK,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-7Q4S6LA7.js";

// src/app/core/site.service.ts
var KEY = "cms_site";
var SiteService = class _SiteService {
  http = inject(HttpClient);
  sites = signal([], ...ngDevMode ? [{ debugName: "sites" }] : []);
  selectedId = signal(sessionStorage.getItem(KEY), ...ngDevMode ? [{ debugName: "selectedId" }] : []);
  selected = computed(() => this.sites().find((s) => s.siteId === this.selectedId()) ?? null, ...ngDevMode ? [{ debugName: "selected" }] : []);
  load() {
    if (USE_MOCK) {
      this.sites.set([{ siteId: "MOCK", name: "Sample site", timezone: "Asia/Dubai" }]);
      this.select("MOCK");
      return;
    }
    this.http.get(`${API_BASE}/api/sites`).subscribe((r) => {
      const list = Array.isArray(r) ? r : r?.data ?? r?.sites ?? [];
      this.sites.set(list);
      if (!list.some((s) => s.siteId === this.selectedId()))
        this.select(list[0]?.siteId ?? null);
    });
  }
  select(id) {
    if (id)
      sessionStorage.setItem(KEY, id);
    else
      sessionStorage.removeItem(KEY);
    this.selectedId.set(id);
  }
  static \u0275fac = function SiteService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SiteService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SiteService, factory: _SiteService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SiteService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  SiteService
};
//# sourceMappingURL=chunk-RRIL2V6H.js.map
