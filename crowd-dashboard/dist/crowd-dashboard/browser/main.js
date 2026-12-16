import {
  AuthService,
  Router,
  RouterOutlet,
  bootstrapApplication,
  provideRouter
} from "./chunk-HGZDQDUF.js";
import {
  Component,
  catchError,
  inject,
  provideHttpClient,
  provideZoneChangeDetection,
  setClassMetadata,
  throwError,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement
} from "./chunk-7HLYV2QH.js";

// src/app/core/auth.guard.ts
var authGuard = () => inject(AuthService).isLoggedIn() ? true : inject(Router).createUrlTree(["/login"]);

// src/app/app.routes.ts
var routes = [
  { path: "login", loadComponent: () => import("./chunk-VEOFVW3D.js").then((m) => m.LoginComponent) },
  {
    path: "",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-5BLRGVGD.js").then((m) => m.ShellComponent),
    children: [
      { path: "", pathMatch: "full", redirectTo: "overview" },
      { path: "overview", loadComponent: () => import("./chunk-HUXFIXMK.js").then((m) => m.OverviewComponent) },
      { path: "entries", loadComponent: () => import("./chunk-E6JQ5VVF.js").then((m) => m.EntriesComponent) }
    ]
  },
  { path: "**", redirectTo: "" }
];

// src/app/core/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const auth = inject(AuthService);
  const t = auth.token();
  const isLogin = req.url.endsWith("/api/auth/login");
  const r = t && !isLogin ? req.clone({ setHeaders: { Authorization: `Bearer ${t}` } }) : req;
  return next(r).pipe(catchError((e) => {
    if (e.status === 401 && !isLogin)
      auth.logout();
    return throwError(() => e);
  }));
};

// src/app/app.config.ts
var appConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), provideHttpClient(withInterceptors([authInterceptor]))]
};

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", imports: [RouterOutlet], template: "<router-outlet />" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 5 });
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch(console.error);
//# sourceMappingURL=main.js.map
