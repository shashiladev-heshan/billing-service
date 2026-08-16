import { NestFactory } from '@nestjs/core';
import { ConfigType } from '@nestjs/config';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { AppModule } from './app.module';
import { appConfig } from './config/app.config';
import { DomainErrorFilter } from './common/errors/domain-error.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // URI versioning with no default: `@Controller({ version: '1' })` serves
  // /v1/..., while infrastructure routes such as /health stay unversioned.
  app.enableVersioning({ type: VersioningType.URI });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new DomainErrorFilter());
  app.enableShutdownHooks();

  const config = app.get<ConfigType<typeof appConfig>>(appConfig.KEY);
  await app.listen(config.port);
}
void bootstrap();
