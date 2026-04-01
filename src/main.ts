import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as express from 'express';
import * as path from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true,
  });

  const expressApp = app.getHttpAdapter().getInstance();

  const publicPath = path.join(process.cwd(), 'public');
  console.log(`📁 Serving static files from: ${publicPath}`);
  expressApp.use(express.static(publicPath));

  expressApp.use(express.json());
  expressApp.use(express.urlencoded({ extended: true }));

  // SPA fallback route uchun regex ishlatish
  expressApp.get(/^\/(?!api).*/, (req, res) => {
    res.sendFile(path.join(publicPath, 'index.html'));
  });

  const port = process.env.PORT ?? 3000;
  try {
    await app.listen(port);
    console.log(`🚗 AUTO_JAM Server is running on http://localhost:${port}`);
  } catch (err) {
    console.error(`⚠️ Port ${port} in use. Trying port 3001...`);
    await app.listen(3001);
    console.log(`🚗 AUTO_JAM Server is running on http://localhost:3001`);
  }
}

bootstrap();