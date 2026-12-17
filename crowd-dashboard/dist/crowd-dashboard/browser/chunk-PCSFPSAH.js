import {
  AnalyticsService
} from "./chunk-BKGOI32I.js";
import {
  NgxSpinnerComponent,
  NgxSpinnerService
} from "./chunk-WWKNT6Z4.js";
import {
  SiteService
} from "./chunk-5BPRHDYR.js";
import {
  Component,
  TitleCasePipe,
  computed,
  effect,
  finalize,
  inject,
  setClassMetadata,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-MX3NPXBE.js";

// src/app/pages/entries/entries.ts
function EntriesComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "button", 19);
    \u0275\u0275listener("click", function EntriesComponent_Conditional_15_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.load());
    });
    \u0275\u0275text(3, "Retry");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r1.error(), " ");
  }
}
function EntriesComponent_For_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td")(2, "div", 20)(3, "span", 21);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "td", 22);
    \u0275\u0275text(13);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "td");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const e_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.initialFor(e_r4.name));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(e_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(e_r4.gender === "-" ? "-" : \u0275\u0275pipeBind1(9, 7, e_r4.gender));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.formatTime(e_r4.entry));
    \u0275\u0275advance();
    \u0275\u0275property("title", e_r4.exit ? "" : "Still inside");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.formatTime(e_r4.exit));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.formatDwell(e_r4.dwell));
  }
}
function EntriesComponent_ForEmpty_34_Conditional_0_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function EntriesComponent_ForEmpty_34_Conditional_0_Conditional_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.load());
    });
    \u0275\u0275text(1, "Retry");
    \u0275\u0275elementEnd();
  }
}
function EntriesComponent_ForEmpty_34_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 23)(2, "div", 24);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 25);
    \u0275\u0275element(4, "path", 26)(5, "circle", 27)(6, "path", 28)(7, "path", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(8, "strong");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, EntriesComponent_ForEmpty_34_Conditional_0_Conditional_12_Template, 2, 0, "button", 30);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.error() ? "Unable to load crowd entries" : "No crowd entries found");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.error() ? "Please check your connection and try again." : "Visitor entry and exit records for today will appear here.");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.error() ? 12 : -1);
  }
}
function EntriesComponent_ForEmpty_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, EntriesComponent_ForEmpty_34_Conditional_0_Template, 13, 3, "tr");
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(!ctx_r1.loading() ? 0 : -1);
  }
}
function EntriesComponent_For_40_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 32);
    \u0275\u0275text(1, "...");
    \u0275\u0275elementEnd();
  }
}
function EntriesComponent_For_40_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function EntriesComponent_For_40_Conditional_1_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const item_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.go(item_r6));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r6 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classProp("active", item_r6 === ctx_r1.page());
    \u0275\u0275property("disabled", ctx_r1.loading());
    \u0275\u0275attribute("aria-current", item_r6 === ctx_r1.page() ? "page" : null);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", item_r6, " ");
  }
}
function EntriesComponent_For_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, EntriesComponent_For_40_Conditional_0_Template, 2, 0, "span", 32)(1, EntriesComponent_For_40_Conditional_1_Template, 2, 5, "button", 33);
  }
  if (rf & 2) {
    const item_r6 = ctx.$implicit;
    \u0275\u0275conditional(item_r6 === "..." ? 0 : 1);
  }
}
var EntriesComponent = class _EntriesComponent {
  api = inject(AnalyticsService);
  site = inject(SiteService);
  spinner = inject(NgxSpinnerService);
  loadSub;
  reqSeq = 0;
  size = 10;
  rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : []);
  total = signal(0, ...ngDevMode ? [{ debugName: "total" }] : []);
  page = signal(1, ...ngDevMode ? [{ debugName: "page" }] : []);
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : []);
  error = signal("", ...ngDevMode ? [{ debugName: "error" }] : []);
  pages = computed(() => Math.max(1, Math.ceil(this.total() / this.size)), ...ngDevMode ? [{ debugName: "pages" }] : []);
  pagerItems = computed(() => {
    const total = this.pages();
    const cur = this.page();
    if (total <= 5)
      return Array.from({ length: total }, (_, i) => i + 1);
    if (cur <= 3)
      return [1, 2, 3, "...", total];
    if (cur >= total - 2)
      return [1, "...", total - 2, total - 1, total];
    return [1, "...", cur - 1, cur, cur + 1, "...", total];
  }, ...ngDevMode ? [{ debugName: "pagerItems" }] : []);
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
  go(p) {
    if (p < 1 || p > this.pages() || p === this.page() || this.loading())
      return;
    this.page.set(p);
    this.load(true);
  }
  formatTime(ts) {
    if (!ts)
      return "--";
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: this.site.selected()?.timezone
    }).format(ts);
  }
  initialFor(name) {
    const cleaned = (name ?? "").trim().replace(/^(mr|mrs|ms|miss|dr|prof)\.?\s+/i, "");
    const ch = (cleaned || name || "?").trim().charAt(0).toUpperCase();
    return ch || "?";
  }
  formatDwell(dwell) {
    if (dwell === null || isNaN(dwell))
      return "--";
    const mins = Math.max(0, Math.round(dwell));
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }
  ngOnDestroy() {
    this.loadSub?.unsubscribe();
    this.spinner.hide("entriesSpinner");
  }
  load(force = false) {
    if (!force && this.loading())
      return;
    const seq = ++this.reqSeq;
    this.loadSub?.unsubscribe();
    this.loading.set(true);
    this.error.set("");
    this.spinner.show("entriesSpinner");
    this.loadSub = this.api.entries(this.api.today(), this.page(), this.size).pipe(finalize(() => {
      if (this.reqSeq === seq)
        this.spinner.hide("entriesSpinner");
    })).subscribe({
      next: (r) => {
        this.rows.set(r.rows);
        this.total.set(r.total);
        this.loading.set(false);
      },
      error: (e) => {
        this.loading.set(false);
        this.rows.set([]);
        this.total.set(0);
        this.error.set(e?.status === 0 ? "Network error \u2014 unable to reach the server." : "Could not load crowd entries.");
      }
    });
  }
  static \u0275fac = function EntriesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EntriesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EntriesComponent, selectors: [["app-entries"]], decls: 44, vars: 6, consts: [[1, "page"], ["name", "entriesSpinner", "bdColor", "rgba(0, 0, 0, 0.72)", "size", "medium", "color", "#ffffff", "type", "ball-spin-clockwise", 3, "fullScreen"], [1, "spinner-label"], [1, "page-head"], ["type", "button", "title", "Refresh today's entries", 1, "date-btn", 3, "click", "disabled"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["x", "3", "y", "4", "width", "18", "height", "18", "rx", "3"], ["x1", "16", "y1", "2", "x2", "16", "y2", "6"], ["x1", "8", "y1", "2", "x2", "8", "y2", "6"], ["x1", "3", "y1", "10", "x2", "21", "y2", "10"], ["role", "alert", 1, "err"], [1, "table-card"], [1, "scroll"], ["aria-label", "Pagination", 1, "pager"], ["type", "button", "aria-label", "Previous page", 1, "nav-arrow", 3, "click", "disabled"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["points", "15 18 9 12 15 6"], ["type", "button", "aria-label", "Next page", 1, "nav-arrow", 3, "click", "disabled"], ["points", "9 18 15 12 9 6"], ["type", "button", 3, "click"], [1, "visitor"], ["aria-hidden", "true", 1, "v-avatar"], [3, "title"], ["colspan", "5", 1, "empty-cell"], [1, "empty-state"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["d", "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"], ["cx", "9", "cy", "7", "r", "4"], ["d", "M23 21v-2a4 4 0 0 0-3-3.87"], ["d", "M16 3.13a4 4 0 0 1 0 7.75"], ["type", "button", 1, "retry-inline"], ["type", "button", 1, "retry-inline", 3, "click"], ["aria-hidden", "true", 1, "ellipsis"], ["type", "button", 1, "page-num", 3, "active", "disabled"], ["type", "button", 1, "page-num", 3, "click", "disabled"]], template: function EntriesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "ngx-spinner", 1)(2, "p", 2);
      \u0275\u0275text(3, "Loading...");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(4, "div", 3)(5, "h2");
      \u0275\u0275text(6, "Crowd Entries");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "button", 4);
      \u0275\u0275listener("click", function EntriesComponent_Template_button_click_7_listener() {
        return ctx.load();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(8, "svg", 5);
      \u0275\u0275element(9, "rect", 6)(10, "line", 7)(11, "line", 8)(12, "line", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(13, "span");
      \u0275\u0275text(14, "Today");
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(15, EntriesComponent_Conditional_15_Template, 4, 1, "p", 10);
      \u0275\u0275elementStart(16, "div", 11)(17, "div", 12)(18, "table")(19, "thead")(20, "tr")(21, "th");
      \u0275\u0275text(22, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "th");
      \u0275\u0275text(24, "Sex");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "th");
      \u0275\u0275text(26, "Entry");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "th");
      \u0275\u0275text(28, "Exit");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "th");
      \u0275\u0275text(30, "Dwell Time");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(31, "tbody");
      \u0275\u0275repeaterCreate(32, EntriesComponent_For_33_Template, 16, 9, "tr", null, \u0275\u0275repeaterTrackByIndex, false, EntriesComponent_ForEmpty_34_Template, 1, 1);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(35, "nav", 13)(36, "button", 14);
      \u0275\u0275listener("click", function EntriesComponent_Template_button_click_36_listener() {
        return ctx.go(ctx.page() - 1);
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(37, "svg", 15);
      \u0275\u0275element(38, "polyline", 16);
      \u0275\u0275elementEnd()();
      \u0275\u0275repeaterCreate(39, EntriesComponent_For_40_Template, 2, 1, null, null, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(41, "button", 17);
      \u0275\u0275listener("click", function EntriesComponent_Template_button_click_41_listener() {
        return ctx.go(ctx.page() + 1);
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(42, "svg", 15);
      \u0275\u0275element(43, "polyline", 18);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("fullScreen", true);
      \u0275\u0275advance(6);
      \u0275\u0275property("disabled", ctx.loading());
      \u0275\u0275advance(8);
      \u0275\u0275conditional(ctx.error() ? 15 : -1);
      \u0275\u0275advance(17);
      \u0275\u0275repeater(ctx.rows());
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.page() <= 1 || ctx.loading());
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.pagerItems());
      \u0275\u0275advance(2);
      \u0275\u0275property("disabled", ctx.page() >= ctx.pages() || ctx.loading());
    }
  }, dependencies: [NgxSpinnerComponent, TitleCasePipe], styles: ["\n\n.page[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: calc(100vh - 64px);\n  padding: 22px 24px 32px;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.spinner-label[_ngcontent-%COMP%] {\n  margin: 14px 0 0;\n  font-size: 16px;\n  font-weight: 500;\n  color: #ffffff;\n}\n.page-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.page-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 600;\n  color: var(--text);\n}\n.date-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 136px;\n  padding: 8px 14px;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: #ffffff;\n  color: var(--text);\n  font-size: 13.5px;\n  font-weight: 500;\n}\n.date-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  color: #374151;\n}\n.date-btn[_ngcontent-%COMP%]:hover {\n  background: #f9fafb;\n}\n.err[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 10px 14px;\n  border-radius: 8px;\n  background: #fef2f2;\n  color: var(--red);\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.err[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: 1px solid currentColor;\n  background: #ffffff;\n  color: var(--red);\n  border-radius: 6px;\n  padding: 4px 10px;\n  font-size: 12.5px;\n}\n.table-card[_ngcontent-%COMP%] {\n  background: #ffffff;\n  border: 1px solid var(--line-soft);\n  border-radius: 10px;\n  overflow: hidden;\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.03);\n}\n.scroll[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\ntable[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\nthead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background: #ebebec;\n}\nth[_ngcontent-%COMP%] {\n  text-align: left;\n  padding: 13px 20px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n  white-space: nowrap;\n}\ntd[_ngcontent-%COMP%] {\n  text-align: left;\n  padding: 12px 20px;\n  border-bottom: 1px solid #f1f3f5;\n  font-size: 13.5px;\n  color: #4b5563;\n  white-space: nowrap;\n}\ntbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: 0;\n}\ntbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #fafbfc;\n}\n.visitor[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  color: #4b5563;\n}\n.v-avatar[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  display: inline-grid;\n  place-items: center;\n  background:\n    linear-gradient(\n      135deg,\n      var(--teal) 0%,\n      var(--ink2) 100%);\n  color: #ffffff;\n  font-size: 12px;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: 0.02em;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.empty-cell[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 40px 16px;\n  color: var(--muted);\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  white-space: normal;\n}\n.empty-state[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  opacity: 0.55;\n  margin-bottom: 2px;\n}\n.empty-state[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text);\n}\n.empty-state[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  color: var(--muted);\n}\n.empty-state[_ngcontent-%COMP%]   .retry-inline[_ngcontent-%COMP%] {\n  margin-top: 6px;\n  padding: 6px 14px;\n  border: 1px solid var(--teal);\n  border-radius: 6px;\n  background: #ffffff;\n  color: var(--teal);\n  font-size: 12.5px;\n  font-weight: 600;\n}\n.empty-state[_ngcontent-%COMP%]   .retry-inline[_ngcontent-%COMP%]:hover {\n  background: #f0fdfa;\n}\n.pager[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 4px 0;\n}\n.nav-arrow[_ngcontent-%COMP%], \n.page-num[_ngcontent-%COMP%] {\n  min-width: 30px;\n  height: 30px;\n  border: 0;\n  background: transparent;\n  color: #4b5563;\n  font-size: 13px;\n  font-weight: 500;\n  display: inline-grid;\n  place-items: center;\n  border-radius: 6px;\n  padding: 0 6px;\n  transition: color 0.15s ease, background-color 0.15s ease;\n}\n.nav-arrow[_ngcontent-%COMP%]:hover:not(:disabled), \n.page-num[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #eef0f3;\n  color: var(--text);\n}\n.nav-arrow[_ngcontent-%COMP%]:disabled, \n.page-num[_ngcontent-%COMP%]:disabled {\n  opacity: 0.35;\n  cursor: default;\n}\n.nav-arrow[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%], \n.page-num[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n}\n.page-num.active[_ngcontent-%COMP%] {\n  color: var(--text);\n  font-weight: 700;\n  border-radius: 0;\n  border-bottom: 2px solid var(--teal);\n}\n.ellipsis[_ngcontent-%COMP%] {\n  display: inline-grid;\n  place-items: center;\n  min-width: 30px;\n  height: 28px;\n  border: 1px solid #d1d5db;\n  border-radius: 6px;\n  background: #ffffff;\n  color: #4b5563;\n  font-size: 13px;\n  line-height: 1;\n  -webkit-user-select: none;\n  user-select: none;\n}\n@media (max-width: 640px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 16px 14px 24px;\n  }\n  th[_ngcontent-%COMP%], \n   td[_ngcontent-%COMP%] {\n    padding: 11px 14px;\n  }\n}\n/*# sourceMappingURL=entries.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EntriesComponent, [{
    type: Component,
    args: [{ selector: "app-entries", imports: [TitleCasePipe, NgxSpinnerComponent], template: `<div class="page">
  <ngx-spinner
    name="entriesSpinner"
    bdColor="rgba(0, 0, 0, 0.72)"
    size="medium"
    color="#ffffff"
    type="ball-spin-clockwise"
    [fullScreen]="true"
  >
    <p class="spinner-label">Loading...</p>
  </ngx-spinner>

  <div class="page-head">
    <h2>Crowd Entries</h2>
    <button type="button" class="date-btn" (click)="load()" [disabled]="loading()" title="Refresh today's entries">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="3" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
      <span>Today</span>
    </button>
  </div>

  @if (error()) {
    <p class="err" role="alert">{{ error() }} <button type="button" (click)="load()">Retry</button></p>
  }

  <div class="table-card">
    <div class="scroll">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Sex</th>
            <th>Entry</th>
            <th>Exit</th>
            <th>Dwell Time</th>
          </tr>
        </thead>
        <tbody>
          @for (e of rows(); track $index) {
            <tr>
              <td>
                <div class="visitor">
                  <span class="v-avatar" aria-hidden="true">{{ initialFor(e.name) }}</span>
                  <span>{{ e.name }}</span>
                </div>
              </td>
              <td>{{ e.gender === '-' ? '-' : (e.gender | titlecase) }}</td>
              <td>{{ formatTime(e.entry) }}</td>
              <td [title]="e.exit ? '' : 'Still inside'">{{ formatTime(e.exit) }}</td>
              <td>{{ formatDwell(e.dwell) }}</td>
            </tr>
          } @empty {
            @if (!loading()) {
              <tr>
                <td colspan="5" class="empty-cell">
                  <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <strong>{{ error() ? 'Unable to load crowd entries' : 'No crowd entries found' }}</strong>
                    <span>{{ error() ? 'Please check your connection and try again.' : 'Visitor entry and exit records for today will appear here.' }}</span>
                    @if (error()) {
                      <button type="button" class="retry-inline" (click)="load()">Retry</button>
                    }
                  </div>
                </td>
              </tr>
            }
          }
        </tbody>
      </table>
    </div>
  </div>

  <nav class="pager" aria-label="Pagination">
    <button
      type="button"
      class="nav-arrow"
      (click)="go(page() - 1)"
      [disabled]="page() <= 1 || loading()"
      aria-label="Previous page"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="15 18 9 12 15 6" />
      </svg>
    </button>

    @for (item of pagerItems(); track $index) {
      @if (item === '...') {
        <span class="ellipsis" aria-hidden="true">...</span>
      } @else {
        <button
          type="button"
          class="page-num"
          [class.active]="item === page()"
          [attr.aria-current]="item === page() ? 'page' : null"
          [disabled]="loading()"
          (click)="go(item)"
        >
          {{ item }}
        </button>
      }
    }

    <button
      type="button"
      class="nav-arrow"
      (click)="go(page() + 1)"
      [disabled]="page() >= pages() || loading()"
      aria-label="Next page"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </button>
  </nav>
</div>
`, styles: ["/* src/app/pages/entries/entries.scss */\n.page {\n  position: relative;\n  min-height: calc(100vh - 64px);\n  padding: 22px 24px 32px;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.spinner-label {\n  margin: 14px 0 0;\n  font-size: 16px;\n  font-weight: 500;\n  color: #ffffff;\n}\n.page-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.page-head h2 {\n  font-size: 20px;\n  font-weight: 600;\n  color: var(--text);\n}\n.date-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 136px;\n  padding: 8px 14px;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: #ffffff;\n  color: var(--text);\n  font-size: 13.5px;\n  font-weight: 500;\n}\n.date-btn svg {\n  width: 16px;\n  height: 16px;\n  color: #374151;\n}\n.date-btn:hover {\n  background: #f9fafb;\n}\n.err {\n  margin: 0;\n  padding: 10px 14px;\n  border-radius: 8px;\n  background: #fef2f2;\n  color: var(--red);\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.err button {\n  border: 1px solid currentColor;\n  background: #ffffff;\n  color: var(--red);\n  border-radius: 6px;\n  padding: 4px 10px;\n  font-size: 12.5px;\n}\n.table-card {\n  background: #ffffff;\n  border: 1px solid var(--line-soft);\n  border-radius: 10px;\n  overflow: hidden;\n  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.03);\n}\n.scroll {\n  overflow-x: auto;\n}\ntable {\n  width: 100%;\n  border-collapse: collapse;\n}\nthead tr {\n  background: #ebebec;\n}\nth {\n  text-align: left;\n  padding: 13px 20px;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--text);\n  white-space: nowrap;\n}\ntd {\n  text-align: left;\n  padding: 12px 20px;\n  border-bottom: 1px solid #f1f3f5;\n  font-size: 13.5px;\n  color: #4b5563;\n  white-space: nowrap;\n}\ntbody tr:last-child td {\n  border-bottom: 0;\n}\ntbody tr:hover {\n  background: #fafbfc;\n}\n.visitor {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  color: #4b5563;\n}\n.v-avatar {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  flex-shrink: 0;\n  display: inline-grid;\n  place-items: center;\n  background:\n    linear-gradient(\n      135deg,\n      var(--teal) 0%,\n      var(--ink2) 100%);\n  color: #ffffff;\n  font-size: 12px;\n  font-weight: 700;\n  line-height: 1;\n  letter-spacing: 0.02em;\n  -webkit-user-select: none;\n  user-select: none;\n}\n.empty-cell {\n  text-align: center;\n  padding: 40px 16px;\n  color: var(--muted);\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  white-space: normal;\n}\n.empty-state svg {\n  width: 30px;\n  height: 30px;\n  opacity: 0.55;\n  margin-bottom: 2px;\n}\n.empty-state strong {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--text);\n}\n.empty-state span {\n  font-size: 12.5px;\n  color: var(--muted);\n}\n.empty-state .retry-inline {\n  margin-top: 6px;\n  padding: 6px 14px;\n  border: 1px solid var(--teal);\n  border-radius: 6px;\n  background: #ffffff;\n  color: var(--teal);\n  font-size: 12.5px;\n  font-weight: 600;\n}\n.empty-state .retry-inline:hover {\n  background: #f0fdfa;\n}\n.pager {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 4px 0;\n}\n.nav-arrow,\n.page-num {\n  min-width: 30px;\n  height: 30px;\n  border: 0;\n  background: transparent;\n  color: #4b5563;\n  font-size: 13px;\n  font-weight: 500;\n  display: inline-grid;\n  place-items: center;\n  border-radius: 6px;\n  padding: 0 6px;\n  transition: color 0.15s ease, background-color 0.15s ease;\n}\n.nav-arrow:hover:not(:disabled),\n.page-num:hover:not(:disabled) {\n  background: #eef0f3;\n  color: var(--text);\n}\n.nav-arrow:disabled,\n.page-num:disabled {\n  opacity: 0.35;\n  cursor: default;\n}\n.nav-arrow svg,\n.page-num svg {\n  width: 15px;\n  height: 15px;\n}\n.page-num.active {\n  color: var(--text);\n  font-weight: 700;\n  border-radius: 0;\n  border-bottom: 2px solid var(--teal);\n}\n.ellipsis {\n  display: inline-grid;\n  place-items: center;\n  min-width: 30px;\n  height: 28px;\n  border: 1px solid #d1d5db;\n  border-radius: 6px;\n  background: #ffffff;\n  color: #4b5563;\n  font-size: 13px;\n  line-height: 1;\n  -webkit-user-select: none;\n  user-select: none;\n}\n@media (max-width: 640px) {\n  .page {\n    padding: 16px 14px 24px;\n  }\n  th,\n  td {\n    padding: 11px 14px;\n  }\n}\n/*# sourceMappingURL=entries.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EntriesComponent, { className: "EntriesComponent", filePath: "src/app/pages/entries/entries.ts", lineNumber: 14 });
})();
export {
  EntriesComponent
};
//# sourceMappingURL=chunk-PCSFPSAH.js.map
