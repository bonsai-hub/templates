import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { __Entite__StateService } from './__entite__.state.service';

@Component({
  selector: '__prefixe__-__entite__-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>__Titre__</h1>
  `,
})
export class __Entite__PageComponent {
  protected readonly state = inject(__Entite__StateService);

  constructor() {
    this.state.load();
  }
}
