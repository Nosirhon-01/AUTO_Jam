import { Controller, Get, OnModuleInit } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController implements OnModuleInit {
  constructor(private readonly appService: AppService) {}

  async onModuleInit() {
    // Wait for database to be initialized
    setTimeout(() => {
      this.appService.initializeApp();
    }, 500);
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
