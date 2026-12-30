import { ChangeDetectionStrategy, Component, ElementRef, effect, input, viewChild } from '@angular/core';
import { Chart, type ChartConfiguration } from 'chart.js/auto';

@Component({
  selector: '__prefixe__-__entite__-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<canvas #canvas></canvas>`,
})
export class __Entite__ChartComponent {
  readonly config = input.required<ChartConfiguration>();
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    effect((onCleanup) => {
      const chart = new Chart(this.canvas().nativeElement, this.config());
      onCleanup(() => chart.destroy());
    });
  }
}
