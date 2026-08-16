import { Global, Module, OnApplicationShutdown } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { DataSource } from 'typeorm';
import { appConfig } from '../config/app.config';

/**
 * Builds the DataSource from validated configuration but does not connect at
 * boot: liveness must not depend on the database being reachable, otherwise the
 * health endpoint goes down with it and there is nothing left to probe.
 * Callers connect on first use via `CheckoutRepository`.
 */
@Global()
@Module({
  providers: [
    {
      provide: DataSource,
      inject: [appConfig.KEY],
      useFactory: (config: ConfigType<typeof appConfig>) =>
        new DataSource({
          type: 'postgres',
          url: config.databaseUrl,
          connectTimeoutMS: config.checkoutTimeoutMs,
          synchronize: false,
        }),
    },
  ],
  exports: [DataSource],
})
export class DatabaseModule implements OnApplicationShutdown {
  constructor(private readonly dataSource: DataSource) {}

  async onApplicationShutdown(): Promise<void> {
    if (!this.dataSource.isInitialized) {
      return;
    }
    // Left to propagate: a connection that will not close cleanly is worth
    // seeing in the shutdown logs rather than being reduced to a warning.
    await this.dataSource.destroy();
  }
}
