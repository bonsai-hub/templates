import type { __Entite__ } from './__entite__';

export const __NOM___REPOSITORY = Symbol('__NOM___REPOSITORY');

export interface __Entite__Repository {
  findById(id: string, userId: string): Promise<__Entite__ | null>;
  save(entity: __Entite__): Promise<void>;
}
