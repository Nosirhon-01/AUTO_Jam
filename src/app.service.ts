import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AppService {
  constructor(private prisma: PrismaService) {}

  async initializeApp() {
    // Database initialization is now handled in PrismaService.onModuleInit()
    console.log('✅ Application initialized');
  }

  getHello(): string {
    return 'AUTO_JAM official✅ - Premium Car Marketplace API';
  }
}
