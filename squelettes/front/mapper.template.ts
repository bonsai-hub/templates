import type { __Entite__Dto } from './__entite__.api-model';
import type { __Entite__ViewModel } from './__entite__.model';

export function to__Entite__ViewModel(dto: __Entite__Dto): __Entite__ViewModel {
  return { id: dto.id, label: dto.name };
}
