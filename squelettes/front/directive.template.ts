import { Directive, ElementRef, effect, inject, input } from '@angular/core';

@Directive({ selector: '[__prefixe__Highlight]' })
export class __Entite__HighlightDirective {
  readonly active = input(false);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    effect(() => this.el.nativeElement.classList.toggle('is-active', this.active()));
  }
}
