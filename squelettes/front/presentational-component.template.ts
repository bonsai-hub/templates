import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { __Entite__ViewModel } from './__entite__.model';

@Component({
  selector: '__prefixe__-__entite__-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button type="button" (click)="selected.emit(item().id)">{{ item().label }}</button>
  `,
})
export class __Entite__CardComponent {
  readonly item = input.required<__Entite__ViewModel>();
  readonly selected = output<string>();
}
