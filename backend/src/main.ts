import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.enableCors();

  // Enable Global Validation DTO Pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Enable Global JSON Custom Exception Formatters
  app.useGlobalFilters(new HttpExceptionFilter());

  // Listen on specified environment port or default to 4000
  const port = process.env.PORT || 4000;
  await app.listen(port);
  console.log(`🚀 T-GUARD production backend has successfully started on: http://localhost:${port}`);
}
bootstrap();
