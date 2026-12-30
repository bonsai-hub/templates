import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check(): { service: string; status: 'ok' } {
    return { service: 'msrv-__NOM__', status: 'ok' };
  }
}
