import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  email = ''; password = '';
  show = signal(false); busy = signal(false); error = signal('');

  toggleShow(input: HTMLInputElement) {
    const start = input.selectionStart;
    const end = input.selectionEnd;
    this.show.set(!this.show());
    queueMicrotask(() => {
      input.focus();
      if (start !== null && end !== null) {
        try { input.setSelectionRange(start, end); } catch {}
      }
    });
  }

  submit() {
    if (!this.email || !this.password) { this.error.set('Enter your email and password.'); return; }
    this.busy.set(true); this.error.set('');
    this.auth.login(this.email.trim(), this.password).subscribe({
      next: () => this.router.navigate(['/overview']),
      error: e => { this.busy.set(false); this.error.set(e?.status === 0 ? 'Cannot reach the server. Check your connection.' : 'Incorrect email or password.'); }
    });
  }
}
