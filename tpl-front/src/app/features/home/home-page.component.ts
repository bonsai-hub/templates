import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: '__PREFIXE__-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<h1>Hello world, c'est __NOM__</h1>`,
})
export class HomePageComponent {}
