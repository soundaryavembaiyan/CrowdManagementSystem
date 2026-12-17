import {
  SocketService
} from "./chunk-EPTSXFXT.js";
import {
  AuthService,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-4G2IIR6P.js";
import {
  SiteService
} from "./chunk-5BPRHDYR.js";
import {
  Component,
  DatePipe,
  ElementRef,
  HostListener,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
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
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-MX3NPXBE.js";

// src/app/pages/shell/shell.ts
var _forTrack0 = ($index, $item) => $item.siteId;
var _forTrack1 = ($index, $item) => $item.id;
function ShellComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 58);
    \u0275\u0275listener("click", function ShellComponent_Conditional_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMobile());
    });
    \u0275\u0275elementEnd();
  }
}
function ShellComponent_For_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r3 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("value", s_r3.siteId)("selected", s_r3.siteId === ctx_r1.site.selectedId());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r3.name, " ");
  }
}
function ShellComponent_ForEmpty_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.site.loading() ? "Loading sites\u2026" : "No sites available");
  }
}
function ShellComponent_Conditional_69_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 61);
    \u0275\u0275text(1, "No movement alerts yet.");
    \u0275\u0275elementEnd();
  }
}
function ShellComponent_Conditional_69_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "div", 64)(2, "span")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 65);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "small");
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "date");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const a_r4 = ctx.$implicit;
    \u0275\u0275classMap(a_r4.severity);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", a_r4.person ? a_r4.person + " \xB7 " : "", "", a_r4.action);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" in ", a_r4.zone);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(a_r4.severity);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", a_r4.site, " \xB7 ", \u0275\u0275pipeBind2(10, 8, a_r4.at, "HH:mm:ss"));
  }
}
function ShellComponent_Conditional_69_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 62);
    \u0275\u0275repeaterCreate(1, ShellComponent_Conditional_69_Conditional_8_For_2_Template, 11, 11, "li", 63, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.socket.alerts());
  }
}
function ShellComponent_Conditional_69_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 52)(1, "div", 59)(2, "span");
    \u0275\u0275text(3, "Live Feed");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 60);
    \u0275\u0275element(5, "i");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(7, ShellComponent_Conditional_69_Conditional_7_Template, 2, 0, "p", 61)(8, ShellComponent_Conditional_69_Conditional_8_Template, 3, 0, "ul", 62);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275classProp("off", !ctx_r1.socket.connected());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.socket.connected() ? "Connected" : "Offline", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.socket.alerts().length ? 7 : 8);
  }
}
function ShellComponent_Conditional_71_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 66);
    \u0275\u0275listener("error", function ShellComponent_Conditional_71_Template_img_error_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.avatarError.set(true));
    });
    \u0275\u0275elementEnd();
  }
}
function ShellComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "svg", 55);
    \u0275\u0275element(1, "circle", 67)(2, "path", 68);
    \u0275\u0275elementEnd();
  }
}
function ShellComponent_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 57)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 45);
    \u0275\u0275listener("click", function ShellComponent_Conditional_74_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.site.load());
    });
    \u0275\u0275text(4, "Retry");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.site.error());
  }
}
var ShellComponent = class _ShellComponent {
  auth = inject(AuthService);
  socket = inject(SocketService);
  site = inject(SiteService);
  collapsed = signal(false, ...ngDevMode ? [{ debugName: "collapsed" }] : []);
  mobileOpen = signal(false, ...ngDevMode ? [{ debugName: "mobileOpen" }] : []);
  alertsOpen = signal(false, ...ngDevMode ? [{ debugName: "alertsOpen" }] : []);
  avatarError = signal(false, ...ngDevMode ? [{ debugName: "avatarError" }] : []);
  lang = signal("en", ...ngDevMode ? [{ debugName: "lang" }] : []);
  ngOnInit() {
    this.socket.connect();
    this.site.load();
  }
  ngOnDestroy() {
    this.socket.disconnect();
  }
  toggleSidebar() {
    if (window.innerWidth <= 900) {
      this.mobileOpen.update((v) => !v);
    } else {
      this.collapsed.update((v) => !v);
    }
  }
  el = inject(ElementRef);
  onDocumentClick(event) {
    if (!this.alertsOpen())
      return;
    const bell = this.el.nativeElement.querySelector(".bell-wrap");
    if (bell && !bell.contains(event.target)) {
      this.alertsOpen.set(false);
    }
  }
  closeMobile() {
    this.mobileOpen.set(false);
  }
  static \u0275fac = function ShellComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ShellComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShellComponent, selectors: [["app-shell"]], hostBindings: function ShellComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function ShellComponent_click_HostBindingHandler($event) {
        return ctx.onDocumentClick($event);
      }, \u0275\u0275resolveDocument);
    }
  }, decls: 76, vars: 19, consts: [[1, "layout"], ["aria-hidden", "true", 1, "backdrop"], [1, "sidebar"], ["viewBox", "0 0 220 420", "fill", "none", "aria-hidden", "true", "preserveAspectRatio", "none", 1, "sidebar-mesh"], ["d", "M-10 310L68 230L148 275L230 190M68 230L30 140M148 275L190 420M68 230L95 380L195 340M-10 385L95 380M148 275L225 265M30 140L135 160L148 275", "stroke", "rgba(255,255,255,0.08)", "stroke-width", "1"], ["cx", "68", "cy", "230", "r", "2.2", "fill", "rgba(255,255,255,0.14)"], ["cx", "148", "cy", "275", "r", "2.2", "fill", "rgba(255,255,255,0.14)"], ["cx", "95", "cy", "380", "r", "2.2", "fill", "rgba(255,255,255,0.14)"], [1, "sidebar-top"], [1, "brand-logo"], ["src", "/images/kloudspot-logo.png", "alt", "", "aria-hidden", "true", 1, "mark"], [1, "wordmark"], ["type", "button", "aria-label", "Toggle navigation", 1, "menu-btn", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "aria-hidden", "true"], ["x1", "4", "y1", "7", "x2", "20", "y2", "7"], ["x1", "4", "y1", "12", "x2", "20", "y2", "12"], ["x1", "4", "y1", "17", "x2", "20", "y2", "17"], ["aria-label", "Main navigation", 1, "nav-list"], ["routerLink", "/overview", "routerLinkActive", "on", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 1, "nav-ico"], ["d", "M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"], [1, "nav-text"], ["routerLink", "/entries", "routerLinkActive", "on", 3, "click"], ["x", "3", "y", "3", "width", "18", "height", "18", "rx", "3"], ["d", "M9 15l6-6M11 9h4v4M9 11v4h4"], ["type", "button", 1, "logout-btn", 3, "click"], ["d", "M12 2v10"], ["d", "M18.36 6.64a9 9 0 1 1-12.73 0"], [1, "main"], [1, "topbar"], [1, "topbar-left"], ["type", "button", "aria-label", "Open menu", 1, "mobile-menu-btn", 3, "click"], [1, "app-title"], ["aria-hidden", "true", 1, "divider"], [1, "site-select"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 1, "pin-ico"], ["d", "M12 21s-6-5.33-6-11a6 6 0 1 1 12 0c0 5.67-6 11-6 11z"], ["cx", "12", "cy", "10", "r", "2.2"], ["aria-label", "Select site", 3, "change", "disabled"], [3, "value", "selected"], ["value", ""], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 1, "chev-ico"], ["points", "6 9 12 15 18 9"], [1, "topbar-right"], ["role", "group", "aria-label", "Language", 1, "lang-pill"], ["type", "button", 3, "click"], [1, "bell-wrap"], ["type", "button", "aria-label", "Live alerts", 1, "bell-btn", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["d", "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"], ["d", "M13.73 21a2 2 0 0 1-3.46 0"], [1, "dot"], ["role", "dialog", "aria-label", "Live feed alerts", 1, "alerts-popover"], ["title", "Account", 1, "avatar"], ["src", "/images/user-avatar.jpg", "alt", "User avatar"], ["viewBox", "0 0 24 24", "fill", "currentColor", "aria-hidden", "true"], [1, "content"], ["role", "alert", 1, "site-err"], ["aria-hidden", "true", 1, "backdrop", 3, "click"], [1, "pop-head"], [1, "feed-status"], [1, "pop-empty"], [1, "pop-list"], [3, "class"], [1, "pop-row"], [1, "sev-badge"], ["src", "/images/user-avatar.jpg", "alt", "User avatar", 3, "error"], ["cx", "12", "cy", "8.5", "r", "3.5"], ["d", "M5.5 19.5c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5"]], template: function ShellComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, ShellComponent_Conditional_1_Template, 1, 0, "div", 1);
      \u0275\u0275elementStart(2, "aside", 2);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(3, "svg", 3);
      \u0275\u0275element(4, "path", 4)(5, "circle", 5)(6, "circle", 6)(7, "circle", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(8, "div", 8)(9, "div", 9);
      \u0275\u0275element(10, "img", 10);
      \u0275\u0275elementStart(11, "span", 11);
      \u0275\u0275text(12, "kloudspot");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "button", 12);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_13_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(14, "svg", 13);
      \u0275\u0275element(15, "line", 14)(16, "line", 15)(17, "line", 16);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(18, "nav", 17)(19, "a", 18);
      \u0275\u0275listener("click", function ShellComponent_Template_a_click_19_listener() {
        return ctx.closeMobile();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(20, "svg", 19);
      \u0275\u0275element(21, "path", 20);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(22, "span", 21);
      \u0275\u0275text(23, "Overview");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "a", 22);
      \u0275\u0275listener("click", function ShellComponent_Template_a_click_24_listener() {
        return ctx.closeMobile();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(25, "svg", 19);
      \u0275\u0275element(26, "rect", 23)(27, "path", 24);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(28, "span", 21);
      \u0275\u0275text(29, "Crowd Entries");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(30, "button", 25);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_30_listener() {
        return ctx.auth.logout();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(31, "svg", 19);
      \u0275\u0275element(32, "path", 26)(33, "path", 27);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(34, "span", 21);
      \u0275\u0275text(35, "Logout");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(36, "div", 28)(37, "header", 29)(38, "div", 30)(39, "button", 31);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_39_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(40, "svg", 13);
      \u0275\u0275element(41, "line", 14)(42, "line", 15)(43, "line", 16);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(44, "span", 32);
      \u0275\u0275text(45, "Crowd Solutions");
      \u0275\u0275elementEnd();
      \u0275\u0275element(46, "span", 33);
      \u0275\u0275elementStart(47, "label", 34);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(48, "svg", 35);
      \u0275\u0275element(49, "path", 36)(50, "circle", 37);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(51, "select", 38);
      \u0275\u0275listener("change", function ShellComponent_Template_select_change_51_listener($event) {
        return ctx.site.select($event.target.value);
      });
      \u0275\u0275repeaterCreate(52, ShellComponent_For_53_Template, 2, 3, "option", 39, _forTrack0, false, ShellComponent_ForEmpty_54_Template, 2, 1, "option", 40);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(55, "svg", 41);
      \u0275\u0275element(56, "polyline", 42);
      \u0275\u0275elementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(57, "div", 43)(58, "div", 44)(59, "button", 45);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_59_listener() {
        return ctx.lang.set("en");
      });
      \u0275\u0275text(60, "En");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "button", 45);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_61_listener() {
        return ctx.lang.set("ar");
      });
      \u0275\u0275text(62, "\u0639");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(63, "div", 46)(64, "button", 47);
      \u0275\u0275listener("click", function ShellComponent_Template_button_click_64_listener() {
        return ctx.alertsOpen.set(!ctx.alertsOpen());
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(65, "svg", 48);
      \u0275\u0275element(66, "path", 49)(67, "path", 50);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(68, "span", 51);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(69, ShellComponent_Conditional_69_Template, 9, 4, "div", 52);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "div", 53);
      \u0275\u0275conditionalCreate(71, ShellComponent_Conditional_71_Template, 1, 0, "img", 54)(72, ShellComponent_Conditional_72_Template, 3, 0, ":svg:svg", 55);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(73, "div", 56);
      \u0275\u0275conditionalCreate(74, ShellComponent_Conditional_74_Template, 5, 1, "div", 57);
      \u0275\u0275element(75, "router-outlet");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275classProp("collapsed", ctx.collapsed())("mobile-open", ctx.mobileOpen());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.mobileOpen() ? 1 : -1);
      \u0275\u0275advance(8);
      \u0275\u0275classProp("hidden-label", ctx.collapsed());
      \u0275\u0275advance(42);
      \u0275\u0275property("disabled", ctx.site.loading() || !ctx.site.sites().length);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.site.sites());
      \u0275\u0275advance(7);
      \u0275\u0275classProp("active", ctx.lang() === "en");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.lang() === "ar");
      \u0275\u0275advance(3);
      \u0275\u0275attribute("aria-expanded", ctx.alertsOpen());
      \u0275\u0275advance(4);
      \u0275\u0275classProp("live-ok", ctx.socket.connected());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.alertsOpen() ? 69 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.avatarError() ? 71 : 72);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.site.error() ? 74 : -1);
    }
  }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive, DatePipe], styles: ['\n\n.layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 224px 1fr;\n  min-height: 100vh;\n  transition: grid-template-columns 0.2s ease;\n}\n.layout.collapsed[_ngcontent-%COMP%] {\n  grid-template-columns: 74px 1fr;\n}\n.backdrop[_ngcontent-%COMP%] {\n  display: none;\n}\n.sidebar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  height: 100vh;\n  background:\n    linear-gradient(\n      180deg,\n      #062121 0%,\n      #092e2d 42%,\n      #114742 100%);\n  color: #ffffff;\n  display: flex;\n  flex-direction: column;\n  padding: 0 12px 18px;\n  overflow: hidden;\n  z-index: 40;\n}\n.sidebar-mesh[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  width: 100%;\n  height: 55%;\n  pointer-events: none;\n}\n.sidebar-top[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  height: 64px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 6px;\n}\n.brand-logo[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: #ffffff;\n  overflow: hidden;\n  white-space: nowrap;\n}\n.brand-logo[_ngcontent-%COMP%]   .mark[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 27px;\n  object-fit: contain;\n  flex-shrink: 0;\n}\n.brand-logo[_ngcontent-%COMP%]   .wordmark[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n.brand-logo.hidden-label[_ngcontent-%COMP%] {\n  display: none;\n}\n.menu-btn[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  display: grid;\n  place-items: center;\n  border: 0;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.9);\n  border-radius: 6px;\n  flex-shrink: 0;\n}\n.menu-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n.menu-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n}\n.collapsed[_ngcontent-%COMP%]   .sidebar-top[_ngcontent-%COMP%] {\n  justify-content: center;\n}\n.nav-list[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  margin-top: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  flex: 1;\n}\n.nav-list[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 11px 14px;\n  border-radius: 6px;\n  color: rgba(255, 255, 255, 0.85);\n  text-decoration: none;\n  font-size: 13.5px;\n  font-weight: 500;\n  white-space: nowrap;\n  transition: background-color 0.15s ease, color 0.15s ease;\n}\n.nav-list[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.1);\n  color: #ffffff;\n}\n.nav-list[_ngcontent-%COMP%]   a.on[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n}\n.nav-list[_ngcontent-%COMP%]   a.on[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  left: 0;\n  top: 8px;\n  bottom: 8px;\n  width: 3px;\n  border-radius: 0 3px 3px 0;\n  background: #ffffff;\n}\n.nav-ico[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.collapsed[_ngcontent-%COMP%]   .nav-text[_ngcontent-%COMP%] {\n  display: none;\n}\n.collapsed[_ngcontent-%COMP%]   .nav-list[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], \n.collapsed[_ngcontent-%COMP%]   .logout-btn[_ngcontent-%COMP%] {\n  justify-content: center;\n  padding-left: 0;\n  padding-right: 0;\n}\n.logout-btn[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 14px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.88);\n  font-size: 13.5px;\n  font-weight: 500;\n}\n.logout-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.1);\n  color: #ffffff;\n}\n.main[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--paper);\n}\n.topbar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 30;\n  height: 64px;\n  background: #ffffff;\n  border-bottom: 1px solid var(--line-soft);\n  padding: 0 24px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.topbar-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  min-width: 0;\n}\n.mobile-menu-btn[_ngcontent-%COMP%] {\n  display: none;\n  width: 34px;\n  height: 34px;\n  place-items: center;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: #ffffff;\n  color: var(--text);\n}\n.mobile-menu-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n}\n.app-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 500;\n  color: var(--text);\n  white-space: nowrap;\n}\n.divider[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 20px;\n  background: var(--line);\n}\n.site-select[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: #ffffff;\n  padding: 6px 10px;\n  color: var(--text);\n}\n.site-select[_ngcontent-%COMP%]   .pin-ico[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  color: #374151;\n  flex-shrink: 0;\n}\n.site-select[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  appearance: none;\n  border: 0;\n  outline: none;\n  background: transparent;\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 500;\n  color: var(--text);\n  padding-right: 18px;\n  cursor: pointer;\n  max-width: 240px;\n  text-overflow: ellipsis;\n}\n.site-select[_ngcontent-%COMP%]   .chev-ico[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 9px;\n  width: 14px;\n  height: 14px;\n  color: #4b5563;\n  pointer-events: none;\n}\n.topbar-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex-shrink: 0;\n}\n.lang-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border: 1px solid var(--line);\n  border-radius: 999px;\n  padding: 2px;\n  background: #ffffff;\n  gap: 2px;\n}\n.lang-pill[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--text-2);\n  font-size: 12.5px;\n  font-weight: 600;\n  display: grid;\n  place-items: center;\n  transition: background-color 0.15s ease, color 0.15s ease;\n}\n.lang-pill[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: var(--teal);\n  color: #ffffff;\n}\n.bell-wrap[_ngcontent-%COMP%] {\n  position: relative;\n}\n.bell-btn[_ngcontent-%COMP%] {\n  position: relative;\n  width: 34px;\n  height: 34px;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--text-2);\n  display: grid;\n  place-items: center;\n}\n.bell-btn[_ngcontent-%COMP%]:hover {\n  background: #f3f4f6;\n}\n.bell-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 19px;\n  height: 19px;\n}\n.bell-btn[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 7px;\n  right: 7px;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #ef4444;\n  border: 1.5px solid #ffffff;\n}\n.alerts-popover[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0;\n  top: calc(100% + 10px);\n  width: min(320px, 85vw);\n  background: #ffffff;\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);\n  padding: 12px;\n  z-index: 50;\n}\n.alerts-popover[_ngcontent-%COMP%]   .pop-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-weight: 600;\n  font-size: 13px;\n  padding-bottom: 8px;\n  border-bottom: 1px solid var(--line-soft);\n}\n.alerts-popover[_ngcontent-%COMP%]   .feed-status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11.5px;\n  font-weight: 500;\n  color: var(--up);\n}\n.alerts-popover[_ngcontent-%COMP%]   .feed-status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.alerts-popover[_ngcontent-%COMP%]   .feed-status.off[_ngcontent-%COMP%] {\n  color: var(--down);\n}\n.alerts-popover[_ngcontent-%COMP%]   .pop-empty[_ngcontent-%COMP%] {\n  margin: 12px 0 4px;\n  font-size: 12.5px;\n  color: var(--muted);\n}\n.alerts-popover[_ngcontent-%COMP%]   .pop-list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 8px 0 0;\n  padding: 0;\n  max-height: 260px;\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.alerts-popover[_ngcontent-%COMP%]   .pop-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 7px 9px;\n  border-radius: 6px;\n  background: #f9fafb;\n  border-left: 3px solid var(--teal);\n  font-size: 12.5px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.alerts-popover[_ngcontent-%COMP%]   .pop-list[_ngcontent-%COMP%]   li.warning[_ngcontent-%COMP%] {\n  border-left-color: #f59e0b;\n}\n.alerts-popover[_ngcontent-%COMP%]   .pop-list[_ngcontent-%COMP%]   li.warning[_ngcontent-%COMP%]   .sev-badge[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n.alerts-popover[_ngcontent-%COMP%]   .pop-list[_ngcontent-%COMP%]   li.high[_ngcontent-%COMP%], \n.alerts-popover[_ngcontent-%COMP%]   .pop-list[_ngcontent-%COMP%]   li.critical[_ngcontent-%COMP%] {\n  border-left-color: var(--down);\n}\n.alerts-popover[_ngcontent-%COMP%]   .pop-list[_ngcontent-%COMP%]   li.high[_ngcontent-%COMP%]   .sev-badge[_ngcontent-%COMP%], \n.alerts-popover[_ngcontent-%COMP%]   .pop-list[_ngcontent-%COMP%]   li.critical[_ngcontent-%COMP%]   .sev-badge[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #991b1b;\n}\n.alerts-popover[_ngcontent-%COMP%]   .pop-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .pop-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n.alerts-popover[_ngcontent-%COMP%]   .pop-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   .sev-badge[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 10px;\n  font-weight: 600;\n  text-transform: uppercase;\n  padding: 2px 6px;\n  border-radius: 999px;\n  background: #e6f4f1;\n  color: var(--teal-dark);\n}\n.alerts-popover[_ngcontent-%COMP%]   .pop-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--muted);\n}\n.avatar[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  overflow: hidden;\n  border: 1px solid var(--line);\n  background:\n    linear-gradient(\n      135deg,\n      var(--teal) 0%,\n      var(--ink2) 100%);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\n.avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.avatar[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n}\n.content[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.site-err[_ngcontent-%COMP%] {\n  margin: 16px 24px 0;\n  padding: 10px 14px;\n  border-radius: 8px;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  color: var(--red);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  font-size: 13.5px;\n}\n.site-err[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: 1px solid currentColor;\n  background: #ffffff;\n  color: var(--red);\n  border-radius: 6px;\n  padding: 4px 12px;\n  font-size: 12.5px;\n  font-weight: 500;\n}\n@media (max-width: 900px) {\n  .layout[_ngcontent-%COMP%], \n   .layout.collapsed[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .sidebar[_ngcontent-%COMP%] {\n    position: fixed;\n    left: 0;\n    top: 0;\n    bottom: 0;\n    width: 240px;\n    transform: translateX(-100%);\n    transition: transform 0.22s ease;\n  }\n  .layout.mobile-open[_ngcontent-%COMP%]   .sidebar[_ngcontent-%COMP%] {\n    transform: translateX(0);\n  }\n  .layout.mobile-open[_ngcontent-%COMP%]   .backdrop[_ngcontent-%COMP%] {\n    display: block;\n    position: fixed;\n    inset: 0;\n    background: rgba(15, 23, 42, 0.45);\n    z-index: 35;\n  }\n  .mobile-menu-btn[_ngcontent-%COMP%] {\n    display: grid;\n  }\n  .topbar[_ngcontent-%COMP%] {\n    padding: 0 14px;\n  }\n  .app-title[_ngcontent-%COMP%], \n   .divider[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .site-select[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n    max-width: 145px;\n  }\n}\n@media (max-width: 480px) {\n  .lang-pill[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n/*# sourceMappingURL=shell.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShellComponent, [{
    type: Component,
    args: [{ selector: "app-shell", imports: [RouterOutlet, RouterLink, RouterLinkActive, DatePipe], template: `<div class="layout" [class.collapsed]="collapsed()" [class.mobile-open]="mobileOpen()">
  @if (mobileOpen()) {
    <div class="backdrop" (click)="closeMobile()" aria-hidden="true"></div>
  }

  <aside class="sidebar">
    <svg class="sidebar-mesh" viewBox="0 0 220 420" fill="none" aria-hidden="true" preserveAspectRatio="none">
      <path d="M-10 310L68 230L148 275L230 190M68 230L30 140M148 275L190 420M68 230L95 380L195 340M-10 385L95 380M148 275L225 265M30 140L135 160L148 275" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
      <circle cx="68" cy="230" r="2.2" fill="rgba(255,255,255,0.14)" />
      <circle cx="148" cy="275" r="2.2" fill="rgba(255,255,255,0.14)" />
      <circle cx="95" cy="380" r="2.2" fill="rgba(255,255,255,0.14)" />
    </svg>

    <div class="sidebar-top">
      <div class="brand-logo" [class.hidden-label]="collapsed()">
        <img class="mark" src="/images/kloudspot-logo.png" alt="" aria-hidden="true" />
        <span class="wordmark">kloudspot</span>
      </div>

      <button
        type="button"
        class="menu-btn"
        (click)="toggleSidebar()"
        aria-label="Toggle navigation"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      </button>
    </div>

    <nav class="nav-list" aria-label="Main navigation">
      <a routerLink="/overview" routerLinkActive="on" (click)="closeMobile()">
        <svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
        </svg>
        <span class="nav-text">Overview</span>
      </a>

      <a routerLink="/entries" routerLinkActive="on" (click)="closeMobile()">
        <svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M9 15l6-6M11 9h4v4M9 11v4h4" />
        </svg>
        <span class="nav-text">Crowd Entries</span>
      </a>
    </nav>

    <button type="button" class="logout-btn" (click)="auth.logout()">
      <svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2v10" />
        <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
      </svg>
      <span class="nav-text">Logout</span>
    </button>
  </aside>

  <div class="main">
    <header class="topbar">
      <div class="topbar-left">
        <button
          type="button"
          class="mobile-menu-btn"
          (click)="toggleSidebar()"
          aria-label="Open menu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>

        <span class="app-title">Crowd Solutions</span>
        <span class="divider" aria-hidden="true"></span>

        <label class="site-select">
          <svg class="pin-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 21s-6-5.33-6-11a6 6 0 1 1 12 0c0 5.67-6 11-6 11z" />
            <circle cx="12" cy="10" r="2.2" />
          </svg>
          <select aria-label="Select site" (change)="site.select($any($event.target).value)" [disabled]="site.loading() || !site.sites().length">
            @for (s of site.sites(); track s.siteId) {
              <option [value]="s.siteId" [selected]="s.siteId === site.selectedId()">
                {{ s.name }}
              </option>
            } @empty {
              <option value="">{{ site.loading() ? 'Loading sites\u2026' : 'No sites available' }}</option>
            }
          </select>
          <svg class="chev-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </label>
      </div>

      <div class="topbar-right">
        <div class="lang-pill" role="group" aria-label="Language">
          <button type="button" [class.active]="lang() === 'en'" (click)="lang.set('en')">En</button>
          <button type="button" [class.active]="lang() === 'ar'" (click)="lang.set('ar')">\u0639</button>
        </div>

        <div class="bell-wrap">
          <button
            type="button"
            class="bell-btn"
            (click)="alertsOpen.set(!alertsOpen())"
            aria-label="Live alerts"
            [attr.aria-expanded]="alertsOpen()"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span class="dot" [class.live-ok]="socket.connected()"></span>
          </button>

          @if (alertsOpen()) {
            <div class="alerts-popover" role="dialog" aria-label="Live feed alerts">
              <div class="pop-head">
                <span>Live Feed</span>
                <span class="feed-status" [class.off]="!socket.connected()">
                  <i></i>{{ socket.connected() ? 'Connected' : 'Offline' }}
                </span>
              </div>
              @if (!socket.alerts().length) {
                <p class="pop-empty">No movement alerts yet.</p>
              } @else {
                <ul class="pop-list">
                  @for (a of socket.alerts(); track a.id) {
                    <li [class]="a.severity">
                      <div class="pop-row">
                        <span><strong>{{ a.person ? a.person + ' \xB7 ' : '' }}{{ a.action }}</strong> in {{ a.zone }}</span>
                        <span class="sev-badge">{{ a.severity }}</span>
                      </div>
                      <small>{{ a.site }} \xB7 {{ a.at | date:'HH:mm:ss' }}</small>
                    </li>
                  }
                </ul>
              }
            </div>
          }
        </div>

        <div class="avatar" title="Account">
          @if (!avatarError()) {
            <img src="/images/user-avatar.jpg" alt="User avatar" (error)="avatarError.set(true)" />
          } @else {
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <circle cx="12" cy="8.5" r="3.5" />
              <path d="M5.5 19.5c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5" />
            </svg>
          }
        </div>
      </div>
    </header>

    <div class="content">
      @if (site.error()) {
        <div class="site-err" role="alert">
          <span>{{ site.error() }}</span>
          <button type="button" (click)="site.load()">Retry</button>
        </div>
      }
      <router-outlet />
    </div>
  </div>
</div>
`, styles: ['/* src/app/pages/shell/shell.scss */\n.layout {\n  display: grid;\n  grid-template-columns: 224px 1fr;\n  min-height: 100vh;\n  transition: grid-template-columns 0.2s ease;\n}\n.layout.collapsed {\n  grid-template-columns: 74px 1fr;\n}\n.backdrop {\n  display: none;\n}\n.sidebar {\n  position: sticky;\n  top: 0;\n  height: 100vh;\n  background:\n    linear-gradient(\n      180deg,\n      #062121 0%,\n      #092e2d 42%,\n      #114742 100%);\n  color: #ffffff;\n  display: flex;\n  flex-direction: column;\n  padding: 0 12px 18px;\n  overflow: hidden;\n  z-index: 40;\n}\n.sidebar-mesh {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  width: 100%;\n  height: 55%;\n  pointer-events: none;\n}\n.sidebar-top {\n  position: relative;\n  z-index: 1;\n  height: 64px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 6px;\n}\n.brand-logo {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: #ffffff;\n  overflow: hidden;\n  white-space: nowrap;\n}\n.brand-logo .mark {\n  width: 24px;\n  height: 27px;\n  object-fit: contain;\n  flex-shrink: 0;\n}\n.brand-logo .wordmark {\n  font-size: 18px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n.brand-logo.hidden-label {\n  display: none;\n}\n.menu-btn {\n  width: 34px;\n  height: 34px;\n  display: grid;\n  place-items: center;\n  border: 0;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.9);\n  border-radius: 6px;\n  flex-shrink: 0;\n}\n.menu-btn:hover {\n  background: rgba(255, 255, 255, 0.1);\n}\n.menu-btn svg {\n  width: 18px;\n  height: 18px;\n}\n.collapsed .sidebar-top {\n  justify-content: center;\n}\n.nav-list {\n  position: relative;\n  z-index: 1;\n  margin-top: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  flex: 1;\n}\n.nav-list a {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 11px 14px;\n  border-radius: 6px;\n  color: rgba(255, 255, 255, 0.85);\n  text-decoration: none;\n  font-size: 13.5px;\n  font-weight: 500;\n  white-space: nowrap;\n  transition: background-color 0.15s ease, color 0.15s ease;\n}\n.nav-list a:hover {\n  background: rgba(255, 255, 255, 0.1);\n  color: #ffffff;\n}\n.nav-list a.on {\n  background: rgba(255, 255, 255, 0.22);\n  color: #ffffff;\n}\n.nav-list a.on::before {\n  content: "";\n  position: absolute;\n  left: 0;\n  top: 8px;\n  bottom: 8px;\n  width: 3px;\n  border-radius: 0 3px 3px 0;\n  background: #ffffff;\n}\n.nav-ico {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n.collapsed .nav-text {\n  display: none;\n}\n.collapsed .nav-list a,\n.collapsed .logout-btn {\n  justify-content: center;\n  padding-left: 0;\n  padding-right: 0;\n}\n.logout-btn {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 14px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: rgba(255, 255, 255, 0.88);\n  font-size: 13.5px;\n  font-weight: 500;\n}\n.logout-btn:hover {\n  background: rgba(255, 255, 255, 0.1);\n  color: #ffffff;\n}\n.main {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  background: var(--paper);\n}\n.topbar {\n  position: sticky;\n  top: 0;\n  z-index: 30;\n  height: 64px;\n  background: #ffffff;\n  border-bottom: 1px solid var(--line-soft);\n  padding: 0 24px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.topbar-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  min-width: 0;\n}\n.mobile-menu-btn {\n  display: none;\n  width: 34px;\n  height: 34px;\n  place-items: center;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: #ffffff;\n  color: var(--text);\n}\n.mobile-menu-btn svg {\n  width: 18px;\n  height: 18px;\n}\n.app-title {\n  font-size: 15px;\n  font-weight: 500;\n  color: var(--text);\n  white-space: nowrap;\n}\n.divider {\n  width: 1px;\n  height: 20px;\n  background: var(--line);\n}\n.site-select {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: #ffffff;\n  padding: 6px 10px;\n  color: var(--text);\n}\n.site-select .pin-ico {\n  width: 15px;\n  height: 15px;\n  color: #374151;\n  flex-shrink: 0;\n}\n.site-select select {\n  appearance: none;\n  border: 0;\n  outline: none;\n  background: transparent;\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 500;\n  color: var(--text);\n  padding-right: 18px;\n  cursor: pointer;\n  max-width: 240px;\n  text-overflow: ellipsis;\n}\n.site-select .chev-ico {\n  position: absolute;\n  right: 9px;\n  width: 14px;\n  height: 14px;\n  color: #4b5563;\n  pointer-events: none;\n}\n.topbar-right {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex-shrink: 0;\n}\n.lang-pill {\n  display: inline-flex;\n  align-items: center;\n  border: 1px solid var(--line);\n  border-radius: 999px;\n  padding: 2px;\n  background: #ffffff;\n  gap: 2px;\n}\n.lang-pill button {\n  width: 28px;\n  height: 28px;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--text-2);\n  font-size: 12.5px;\n  font-weight: 600;\n  display: grid;\n  place-items: center;\n  transition: background-color 0.15s ease, color 0.15s ease;\n}\n.lang-pill button.active {\n  background: var(--teal);\n  color: #ffffff;\n}\n.bell-wrap {\n  position: relative;\n}\n.bell-btn {\n  position: relative;\n  width: 34px;\n  height: 34px;\n  border: 0;\n  border-radius: 50%;\n  background: transparent;\n  color: var(--text-2);\n  display: grid;\n  place-items: center;\n}\n.bell-btn:hover {\n  background: #f3f4f6;\n}\n.bell-btn svg {\n  width: 19px;\n  height: 19px;\n}\n.bell-btn .dot {\n  position: absolute;\n  top: 7px;\n  right: 7px;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #ef4444;\n  border: 1.5px solid #ffffff;\n}\n.alerts-popover {\n  position: absolute;\n  right: 0;\n  top: calc(100% + 10px);\n  width: min(320px, 85vw);\n  background: #ffffff;\n  border: 1px solid var(--line);\n  border-radius: 10px;\n  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);\n  padding: 12px;\n  z-index: 50;\n}\n.alerts-popover .pop-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-weight: 600;\n  font-size: 13px;\n  padding-bottom: 8px;\n  border-bottom: 1px solid var(--line-soft);\n}\n.alerts-popover .feed-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11.5px;\n  font-weight: 500;\n  color: var(--up);\n}\n.alerts-popover .feed-status i {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: currentColor;\n}\n.alerts-popover .feed-status.off {\n  color: var(--down);\n}\n.alerts-popover .pop-empty {\n  margin: 12px 0 4px;\n  font-size: 12.5px;\n  color: var(--muted);\n}\n.alerts-popover .pop-list {\n  list-style: none;\n  margin: 8px 0 0;\n  padding: 0;\n  max-height: 260px;\n  overflow-y: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.alerts-popover .pop-list li {\n  padding: 7px 9px;\n  border-radius: 6px;\n  background: #f9fafb;\n  border-left: 3px solid var(--teal);\n  font-size: 12.5px;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.alerts-popover .pop-list li.warning {\n  border-left-color: #f59e0b;\n}\n.alerts-popover .pop-list li.warning .sev-badge {\n  background: #fef3c7;\n  color: #92400e;\n}\n.alerts-popover .pop-list li.high,\n.alerts-popover .pop-list li.critical {\n  border-left-color: var(--down);\n}\n.alerts-popover .pop-list li.high .sev-badge,\n.alerts-popover .pop-list li.critical .sev-badge {\n  background: #fee2e2;\n  color: #991b1b;\n}\n.alerts-popover .pop-list li .pop-row {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n.alerts-popover .pop-list li .sev-badge {\n  flex-shrink: 0;\n  font-size: 10px;\n  font-weight: 600;\n  text-transform: uppercase;\n  padding: 2px 6px;\n  border-radius: 999px;\n  background: #e6f4f1;\n  color: var(--teal-dark);\n}\n.alerts-popover .pop-list li small {\n  font-size: 11px;\n  color: var(--muted);\n}\n.avatar {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  overflow: hidden;\n  border: 1px solid var(--line);\n  background:\n    linear-gradient(\n      135deg,\n      var(--teal) 0%,\n      var(--ink2) 100%);\n  color: #ffffff;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n}\n.avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.avatar svg {\n  width: 20px;\n  height: 20px;\n}\n.content {\n  flex: 1;\n}\n.site-err {\n  margin: 16px 24px 0;\n  padding: 10px 14px;\n  border-radius: 8px;\n  background: #fef2f2;\n  border: 1px solid #fecaca;\n  color: var(--red);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  font-size: 13.5px;\n}\n.site-err button {\n  border: 1px solid currentColor;\n  background: #ffffff;\n  color: var(--red);\n  border-radius: 6px;\n  padding: 4px 12px;\n  font-size: 12.5px;\n  font-weight: 500;\n}\n@media (max-width: 900px) {\n  .layout,\n  .layout.collapsed {\n    grid-template-columns: 1fr;\n  }\n  .sidebar {\n    position: fixed;\n    left: 0;\n    top: 0;\n    bottom: 0;\n    width: 240px;\n    transform: translateX(-100%);\n    transition: transform 0.22s ease;\n  }\n  .layout.mobile-open .sidebar {\n    transform: translateX(0);\n  }\n  .layout.mobile-open .backdrop {\n    display: block;\n    position: fixed;\n    inset: 0;\n    background: rgba(15, 23, 42, 0.45);\n    z-index: 35;\n  }\n  .mobile-menu-btn {\n    display: grid;\n  }\n  .topbar {\n    padding: 0 14px;\n  }\n  .app-title,\n  .divider {\n    display: none;\n  }\n  .site-select select {\n    max-width: 145px;\n  }\n}\n@media (max-width: 480px) {\n  .lang-pill {\n    display: none;\n  }\n}\n/*# sourceMappingURL=shell.css.map */\n'] }]
  }], null, { onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShellComponent, { className: "ShellComponent", filePath: "src/app/pages/shell/shell.ts", lineNumber: 14 });
})();
export {
  ShellComponent
};
//# sourceMappingURL=chunk-YQWFXEFE.js.map
