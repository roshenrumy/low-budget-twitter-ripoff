import { NestFactory } from '@nestjs/core';
import { FeedSvcModule } from './feed-svc.module';
import { ConfigService } from '@nestjs/config';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Configuration } from './types';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(FeedSvcModule);

  const configService: ConfigService<Configuration> = app.get(ConfigService);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.REDIS,
    options: {
      host: configService.getOrThrow<Configuration['redis']>('redis').host,
      port: configService.getOrThrow<Configuration['redis']>('redis').port,
    },
  });

  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  app.use(cookieParser());

  app.setGlobalPrefix('api/v1');

  await app.startAllMicroservices();

  await app.listen(8083);
}
bootstrap();
