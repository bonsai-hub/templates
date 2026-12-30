import { Inject, Injectable } from '@nestjs/common';
import { __NOM___REPOSITORY, type __Entite__Repository } from '../domain/__entite__.repository';
import { __Entite__NotFoundError } from '../domain/__entite__.errors';

export interface Get__Entite__Input {
  userId: string;
  id: string;
}

@Injectable()
export class Get__Entite__UseCase {
  constructor(@Inject(__NOM___REPOSITORY) private readonly repository: __Entite__Repository) {}

  async execute(input: Get__Entite__Input) {
    const entity = await this.repository.findById(input.id, input.userId);
    if (!entity) {
      throw new __Entite__NotFoundError(input.id);
    }
    return entity;
  }
}
