import { Component, ElementRef, ViewChild, effect, input, OnDestroy } from '@angular/core';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

export interface Dataset { label: string; data: number[]; color: string; fill?: boolean; }

@Component({
  selector: 'app-chart',
  templateUrl: './chart.html',
  styleUrl: './chart.scss'
})
export class ChartComponent implements OnDestroy {
  type = input<'line' | 'doughnut'>('line');
  labels = input<string[]>([]);
  datasets = input<Dataset[]>([]);
  @ViewChild('c', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  constructor() {
    effect(() => {
      const type = this.type(), labels = this.labels(), ds = this.datasets();
      this.chart?.destroy();
      const doughnut = type === 'doughnut';
      this.chart = new Chart(this.canvas.nativeElement, {
        type,
        data: {
          labels,
          datasets: ds.map(d => doughnut
            ? { data: d.data, backgroundColor: d.color.split('|'), borderWidth: 0 }
            : { label: d.label, data: d.data, borderColor: d.color, backgroundColor: d.color + '22', fill: d.fill ?? false, tension: .35, pointRadius: 0, borderWidth: 2 })
        },
        options: {
          responsive: true, maintainAspectRatio: false, animation: false,
          plugins: { legend: { display: doughnut || ds.length > 1, position: 'bottom' } },
          scales: doughnut ? {} : { x: { grid: { display: false } }, y: { beginAtZero: true, grid: { color: '#e9efee' } } }
        }
      });
    });
  }
  ngOnDestroy() { this.chart?.destroy(); }
}
