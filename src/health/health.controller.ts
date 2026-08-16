import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';
import { HealthResponseDto } from './dto/health-response.dto';

/**
 * Unversioned by design: health, readiness and metrics are infrastructure
 * routes, not part of the public API contract, so they are exempt from the
 * `/v1` prefix that externally-reachable routes carry.
 */
@Controller('health')
export class HealthController {
  constructor(private readonly health: HealthService) {}

  @Get()
  check(): HealthResponseDto {
    return this.health.check();
  }
}
