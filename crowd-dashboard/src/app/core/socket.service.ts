import { Injectable, inject, signal } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { AuthService } from './auth.service';
import { SOCKET_URL, USE_MOCK } from './config';

export interface AlertEvent { id: number; action: string; zone: string; site: string; severity: string; at: number; }

@Injectable({ providedIn: 'root' })
export class SocketService {
  private auth = inject(AuthService);
  private socket?: Socket;
  readonly liveOccupancy = signal<number | null>(null);
  readonly alerts = signal<AlertEvent[]>([]);
  readonly connected = signal(false);
  private seq = 0;

  connect() {
    if (this.socket || USE_MOCK) { if (USE_MOCK) this.mock(); return; }
    this.socket = io(SOCKET_URL, { transports: ['websocket'], auth: { token: this.auth.token() } });
    this.socket.on('connect', () => this.connected.set(true));
    this.socket.on('disconnect', () => this.connected.set(false));
    this.socket.on('live_occupancy', (d: any) => {
      const n = typeof d === 'number' ? d : d?.occupancy ?? d?.count ?? d?.liveOccupancy ?? d?.currentOccupancy;
      if (typeof n === 'number') this.liveOccupancy.set(n);
    });
    this.socket.on('alert', (d: any) => this.push({
      action: d?.action ?? d?.type ?? 'entry', zone: d?.zone ?? d?.zoneName ?? '-',
      site: d?.site ?? d?.siteName ?? '-', severity: String(d?.severity ?? 'info').toLowerCase()
    }));
  }

  disconnect() { this.socket?.disconnect(); this.socket = undefined; this.connected.set(false); }

  private push(a: Omit<AlertEvent, 'id' | 'at'>) {
    this.alerts.update(l => [{ ...a, id: ++this.seq, at: Date.now() }, ...l].slice(0, 30));
  }

  private mock() {
    this.liveOccupancy.set(212); this.connected.set(true);
    setInterval(() => {
      this.liveOccupancy.update(v => Math.max(0, (v ?? 200) + Math.round((Math.random() - .45) * 6)));
      this.push({ action: Math.random() > .5 ? 'entry' : 'exit', zone: ['Lobby', 'Food court', 'Level 2'][this.seq % 3],
        site: 'Main campus', severity: ['info', 'warning', 'critical'][this.seq % 3] });
    }, 3500);
  }
}
