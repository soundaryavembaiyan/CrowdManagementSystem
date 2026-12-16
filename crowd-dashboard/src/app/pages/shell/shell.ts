import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { SocketService } from '../../core/socket.service';
import { SiteService } from '../../core/site.service';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell.html',
  styleUrl: './shell.scss'
})
export class ShellComponent implements OnInit, OnDestroy {
  auth = inject(AuthService);
  socket = inject(SocketService);
  site = inject(SiteService);
  ngOnInit() { this.socket.connect(); this.site.load(); }
  ngOnDestroy() { this.socket.disconnect(); }
}
