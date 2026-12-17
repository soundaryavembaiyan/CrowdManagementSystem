import { Component, ElementRef, HostListener, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { SocketService } from '../../core/socket.service';
import { SiteService } from '../../core/site.service';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, DatePipe],
  templateUrl: './shell.html',
  styleUrl: './shell.scss'
})
export class ShellComponent implements OnInit, OnDestroy {
  auth = inject(AuthService);
  socket = inject(SocketService);
  site = inject(SiteService);

  collapsed = signal(false);
  mobileOpen = signal(false);
  alertsOpen = signal(false);
  avatarError = signal(false);
  lang = signal<'en' | 'ar'>('en');

  ngOnInit() {
    this.socket.connect();
    this.site.load();
  }

  ngOnDestroy() {
    this.socket.disconnect();
  }

  toggleSidebar() {
    if (window.innerWidth <= 900) {
      this.mobileOpen.update(v => !v);
    } else {
      this.collapsed.update(v => !v);
    }
  }

  private el = inject(ElementRef<HTMLElement>);

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.alertsOpen()) return;
    const bell = this.el.nativeElement.querySelector('.bell-wrap');
    if (bell && !bell.contains(event.target as Node)) {
      this.alertsOpen.set(false);
    }
  }

  closeMobile() {
    this.mobileOpen.set(false);
  }
}
