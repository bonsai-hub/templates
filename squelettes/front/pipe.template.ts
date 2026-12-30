import { Pipe, type PipeTransform } from '@angular/core';
import type { __Entite__ViewModel } from './__entite__.model';

@Pipe({ name: '__entite__Label', pure: true })
export class __Entite__LabelPipe implements PipeTransform {
  transform(value: __Entite__ViewModel | null): string {
    return value?.label ?? '';
  }
}
