import { Injectable, computed, inject, signal } from '@angular/core';
import { __Entite__ApiService } from './__entite__.api.service';
import { to__Entite__ViewModel } from './__entite__.mapper';
import type { __Entite__ViewModel } from './__entite__.model';

@Injectable({ providedIn: 'root' })
export class __Entite__StateService {
  private readonly api = inject(__Entite__ApiService);
  private readonly items = signal<__Entite__ViewModel[]>([]);

  readonly all = this.items.asReadonly();
  readonly count = computed(() => this.items().length);

  load(): void {
    this.api.list().subscribe((dtos) => this.items.set(dtos.map(to__Entite__ViewModel)));
  }
}
