import { ApiProperty } from '@nestjs/swagger';

export class HealthChecksDto {
  @ApiProperty({ example: 'up', enum: ['up'], description: 'État de la base' })
  database!: 'up';
}

export class HealthResponseDto {
  @ApiProperty({ example: '__NOM__', description: 'Nom du service (APP_NAME)' })
  service!: string;

  @ApiProperty({ example: 'ok', description: 'État du service' })
  status!: 'ok';

  @ApiProperty({ type: HealthChecksDto, description: 'État des dépendances' })
  checks!: HealthChecksDto;
}
