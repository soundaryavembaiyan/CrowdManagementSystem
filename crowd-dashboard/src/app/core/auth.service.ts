import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { map, tap } from 'rxjs';
import { API_BASE } from './config';

const KEY = 'cms_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  readonly token = signal<string | null>(sessionStorage.getItem(KEY));

  isLoggedIn() { return !!this.token(); }

  login(email: string, password: string) {
    return this.http.post<any>(`${API_BASE}/api/auth/login`, { email, password }).pipe(
      map(r => r?.token ?? r?.accessToken ?? r?.access_token ?? r?.data?.token ?? r?.data?.accessToken),
      tap(t => {
        if (!t) throw new Error('No token in response');
        sessionStorage.setItem(KEY, t);
        this.token.set(t);
      })
    );
  }

  logout() {
    sessionStorage.removeItem(KEY);
    this.token.set(null);
    this.router.navigate(['/login']);
  }
}
