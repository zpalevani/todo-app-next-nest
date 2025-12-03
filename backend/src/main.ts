import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);
    
    // Enable validation
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      transform: true,
    }));
    
    // Enable CORS for frontend
    app.enableCors({
      origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
      credentials: true,
    });

    const port = process.env.PORT || 3001;
    await app.listen(port);
    console.log(`✅ Backend server running on http://localhost:${port}`);
    console.log(`📡 API available at http://localhost:${port}/todos`);
  } catch (error) {
    console.error('❌ Error starting server:', error);
    process.exit(1);
  }
}
bootstrap();
