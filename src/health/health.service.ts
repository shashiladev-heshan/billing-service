import { Injectable } from '@nestjs/common';
import { HealthResponseDto } from './dto/health-response.dto';

@Injectable()
export class HealthService {
  private readonly startedAt = Date.now();

  /**
   * Liveness only: reports that the process is up and serving. It deliberately
   * does not probe the database — a liveness check that fails on a dependency
   * outage gets the container restarted, which fixes nothing and loses the
   * in-flight requests that were still succeeding.
   */
  check(): HealthResponseDto {
    return {
      status: 'ok',
      uptimeSeconds: Math.floor((Date.now() - this.startedAt) / 1000),
    };
  }
}
