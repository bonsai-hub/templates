import { Injectable } from '@nestjs/common';
import type { Prisma, __Entite__ as __Entite__Row } from '@prisma/client';
import { PrismaService } from '../../../core/persistence/prisma.service';
import type { __Entite__ } from '../domain/__entite__';
import type { __Entite__Repository } from '../domain/__entite__.repository';

@Injectable()
export class Prisma__Entite__Repository implements __Entite__Repository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string, userId: string): Promise<__Entite__ | null> {
    const row = await this.prisma.__entite__.findFirst({ where: { id, userId } });
    return row ? toDomain(row) : null;
  }

  async save(entity: __Entite__): Promise<void> {
    const data: Prisma.__Entite__UncheckedCreateInput = toRow(entity);
    await this.prisma.__entite__.upsert({
      where: { id: data.id },
      create: data,
      update: data,
    });
  }
}

declare function toDomain(row: __Entite__Row): __Entite__;
declare function toRow(entity: __Entite__): Prisma.__Entite__UncheckedCreateInput;
