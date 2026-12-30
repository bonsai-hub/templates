import { Controller, Get, Param } from '@nestjs/common';
import { CurrentUser } from '../../../core/auth/current-user.decorator';
import { Get__Entite__UseCase } from '../application/get-__entite__.use-case';

@Controller('__entites__')
export class __Entite__Controller {
  constructor(private readonly get__Entite__: Get__Entite__UseCase) {}

  @Get(':id')
  async get(@Param('id') id: string, @CurrentUser() userId: string) {
    return this.get__Entite__.execute({ userId, id });
  }
}
