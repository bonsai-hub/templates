import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BhLayout } from '@bonsai-hub/design-system';

@Component({
  selector: '__PREFIXE__-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BhLayout],
  template: `
    <bh-layout>
      <span bhLayoutBrand>__NOM__</span>
      <span bhLayoutTitle>__NOM__</span>
      <section class="home">
        <h1>__NOM__</h1>
        <p>Front bonsai, généré à partir du squelette tpl-front.</p>
      </section>
      <span bhLayoutFooter>bonsai · __NOM__</span>
    </bh-layout>
  `,
  styles: `
    .home {
      display: grid;
      gap: var(--bh-space-3);
    }
    h1 {
      margin: 0;
      font-size: 1.8rem;
    }
    p {
      margin: 0;
      color: var(--bh-text-muted);
    }
  `,
})
export class HomePageComponent {}
