import { Component, ElementRef, ViewChild, effect, input, OnDestroy } from '@angular/core';
import { Chart, Plugin, registerables } from 'chart.js';

Chart.register(...registerables);

export interface Dataset {
  label: string;
  data: number[];
  color: string;
  fill?: boolean;
}

const liveMarkerPlugin: Plugin = {
  id: 'liveMarker',
  afterDatasetsDraw(chart, _args, opts: any) {
    if (!opts?.enabled) return;
    const meta = chart.getDatasetMeta(0);
    const last = meta?.data?.at(-1);
    if (!last) return;
    const { ctx, chartArea } = chart;
    const x = last.x;
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#b91c1c';
    ctx.lineWidth = 1.5;
    ctx.moveTo(x, chartArea.top + 40);
    ctx.lineTo(x, chartArea.bottom);
    ctx.stroke();

    ctx.setLineDash([]);
    const bw = 20;
    const bh = 38;
    const bx = x - bw / 2;
    const by = chartArea.top;
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 4);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = '600 9px Figtree, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.translate(x, by + bh / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('LIVE', 0, 0);
    ctx.restore();
  }
};

@Component({
  selector: 'app-chart',
  templateUrl: './chart.html',
  styleUrl: './chart.scss'
})
export class ChartComponent implements OnDestroy {
  type = input<'line' | 'doughnut'>('line');
  labels = input<string[]>([]);
  datasets = input<Dataset[]>([]);
  xLabel = input<string>('');
  yLabel = input<string>('');
  showLiveMarker = input<boolean>(false);
  showLegend = input<boolean>(false);

  @ViewChild('c', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  constructor() {
    effect(() => {
      const type = this.type();
      const labels = this.labels();
      const ds = this.datasets();
      const xLabel = this.xLabel();
      const yLabel = this.yLabel();
      const showLiveMarker = this.showLiveMarker();
      const showLegend = this.showLegend();

      this.chart?.destroy();
      const doughnut = type === 'doughnut';

      this.chart = new Chart(this.canvas.nativeElement, {
        type,
        plugins: [liveMarkerPlugin],
        data: {
          labels,
          datasets: ds.map(d =>
            doughnut
              ? {
                  data: d.data,
                  backgroundColor: d.color.split('|'),
                  borderWidth: 0,
                  borderRadius: 6,
                  spacing: 4
                }
              : {
                  label: d.label,
                  data: d.data,
                  borderColor: d.color,
                  backgroundColor: (context: any) => {
                    const { chart } = context;
                    const { ctx, chartArea } = chart;
                    if (!chartArea || !d.fill) return d.color + '20';
                    const g = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                    g.addColorStop(0, d.color + '33');
                    g.addColorStop(1, d.color + '02');
                    return g;
                  },
                  fill: d.fill ?? false,
                  tension: 0.4,
                  pointRadius: 0,
                  pointHoverRadius: 4,
                  borderWidth: 1.8
                }
          )
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: false,
          cutout: doughnut ? '72%' : undefined,
          layout: {
            padding: showLiveMarker ? { top: 6, right: 14 } : { top: 4, right: 8 }
          },
          plugins: {
            legend: { display: showLegend, position: 'bottom' },
            ...( { liveMarker: { enabled: !doughnut && showLiveMarker } } as any )
          },
          scales: doughnut
            ? {}
            : {
                x: {
                  border: { color: '#e5e7eb' },
                  grid: { color: '#f1f3f5' },
                  ticks: { color: '#6b7280', font: { size: 11 }, maxRotation: 0, autoSkipPadding: 14 },
                  title: xLabel
                    ? { display: true, text: xLabel, color: '#374151', font: { size: 12, weight: 500 }, padding: { top: 6 } }
                    : undefined
                },
                y: {
                  beginAtZero: true,
                  border: { color: '#e5e7eb' },
                  grid: { color: '#f1f3f5' },
                  ticks: { color: '#6b7280', font: { size: 11 } },
                  title: yLabel
                    ? { display: true, text: yLabel, color: '#374151', font: { size: 12, weight: 500 }, padding: { bottom: 6 } }
                    : undefined
                }
              }
        } as any
      });
    });
  }

  ngOnDestroy() {
    this.chart?.destroy();
  }
}
