import { Injectable, inject, signal } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { AuthService } from './auth.service';
import { SOCKET_URL, USE_MOCK } from './config';

export interface AlertEvent {
  id: number;
  action: string;
  person?: string;
  zone: string;
  site: string;
  siteId?: string;
  severity: string;
  at: number;
}

@Injectable({ providedIn: 'root' })
export class SocketService {
  private auth = inject(AuthService);
  private socket?: Socket;
  private mockTimer?: ReturnType<typeof setInterval>;

  readonly liveOccupancy = signal<number | null>(null);
  readonly siteOccupancy = signal<Record<string, number>>({});
  readonly alerts = signal<AlertEvent[]>([]);
  readonly connected = signal(false);
  private seq = 0;

  occupancyFor(siteId: string | null): number | null {
    if (!siteId) return this.liveOccupancy();
    return this.siteOccupancy()[siteId] ?? null;
  }

  connect() {
    if (this.socket || USE_MOCK) {
      if (USE_MOCK && !this.mockTimer) this.mock();
      return;
    }
    this.socket = io(SOCKET_URL, {
      transports: ['websocket'],
      auth: { token: this.auth.token() }
    });
    this.socket.on('connect', () => this.connected.set(true));
    this.socket.on('disconnect', () => this.connected.set(false));

    this.socket.on('live_occupancy', (d: any) => {
      const n =
        typeof d === 'number'
          ? d
          : d?.siteOccupancy ?? d?.occupancy ?? d?.count ?? d?.liveOccupancy ?? d?.currentOccupancy;
      if (typeof n === 'number') {
        this.liveOccupancy.set(n);
        if (d?.siteId) {
          this.siteOccupancy.update(map => ({ ...map, [d.siteId]: n }));
        }
      }
    });

    this.socket.on('alert', (d: any) =>
      this.push(
        {
          action: d?.direction ?? d?.action ?? d?.type ?? 'entry',
          person: d?.personName ?? d?.name,
          zone: d?.zone ?? d?.zoneName ?? '-',
          site: d?.site ?? d?.siteName ?? '-',
          siteId: d?.siteId,
          severity: String(d?.severity ?? 'info').toLowerCase()
        },
        typeof d?.ts === 'number' ? d.ts : Date.now()
      )
    );
  }

  disconnect() {
    if (this.mockTimer) {
      clearInterval(this.mockTimer);
      this.mockTimer = undefined;
    }
    this.socket?.disconnect();
    this.socket = undefined;
    this.connected.set(false);
    this.liveOccupancy.set(null);
    this.siteOccupancy.set({});
    this.alerts.set([]);
  }

  private push(a: Omit<AlertEvent, 'id' | 'at'>, at = Date.now()) {
    this.alerts.update(l => [{ ...a, id: ++this.seq, at }, ...l].slice(0, 30));
  }

  private mock() {
    this.liveOccupancy.set(212);
    this.siteOccupancy.set({ MOCK: 212 });
    this.connected.set(true);
    this.mockTimer = setInterval(() => {
      const nextVal = Math.max(0, (this.liveOccupancy() ?? 200) + Math.round((Math.random() - 0.45) * 6));
      this.liveOccupancy.set(nextVal);
      this.siteOccupancy.update(m => ({ ...m, MOCK: nextVal }));
      this.push({
        action: Math.random() > 0.5 ? 'entry' : 'exit',
        zone: ['Lobby', 'Food court', 'Level 2'][this.seq % 3],
        site: 'Main campus',
        severity: ['info', 'warning', 'critical'][this.seq % 3]
      });
    }, 3500);
  }
}
