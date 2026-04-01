import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({
      datasources: {
        db: {
          url: process.env.DATABASE_URL,
        },
      },
    });
  }

  async onModuleInit() {
    try {
      await this.$connect();
      console.log('✅ Connected to PostgreSQL Database');
      
      // Try to initialize data, but skip if migrations haven't been run
      try {
        // Initialize default admin if not exists
        const adminCount = await this.admin.count();
        if (adminCount === 0) {
          const hashedPassword = await bcrypt.hash('admin123', 10);
          await this.admin.create({
            data: {
              email: 'admin@autojam.uz',
              password: hashedPassword,
            },
          });
          console.log('✅ Default admin created: admin@autojam.uz / admin123');
        }

        // Seed sample cars if empty
        const carCount = await this.car.count();
        if (carCount === 0) {
          const sampleCars = [
            {
              name: 'BMW M5',
              brand: 'BMW',
              price: 120000,
              year: 2024,
              description: 'Luxury sports sedan with premium features',
              phone: '+998901234567',
              email: 'contact@bmw.uz',
              location: 'Tashkent',
              image: '/uploads/bmw-m5.jpg',
            },
            {
              name: 'Mercedes-AMG E63',
              brand: 'Mercedes-Benz',
              price: 135000,
              year: 2024,
              description: 'High-performance executive car',
              phone: '+998901234568',
              email: 'contact@mercedes.uz',
              location: 'Tashkent',
              image: '/uploads/mercedes-e63.jpg',
            },
            {
              name: 'Audi RS6',
              brand: 'Audi',
              price: 125000,
              year: 2023,
              description: 'Premium performance wagon',
              phone: '+998901234569',
              email: 'contact@audi.uz',
              location: 'Tashkent',
              image: '/uploads/audi-rs6.jpg',
            },
            {
              name: 'Porsche 911',
              brand: 'Porsche',
              price: 150000,
              year: 2024,
              description: 'Iconic sports car',
              phone: '+998901234570',
              email: 'contact@porsche.uz',
              location: 'Tashkent',
              image: '/uploads/porsche-911.jpg',
            },
            {
              name: 'Range Rover Sport',
              brand: 'Land Rover',
              price: 95000,
              year: 2023,
              description: 'Luxury SUV with advanced technology',
              phone: '+998901234571',
              email: 'contact@landrover.uz',
              location: 'Tashkent',
              image: '/uploads/range-rover.jpg',
            },
            {
              name: 'Tesla Model S',
              brand: 'Tesla',
              price: 110000,
              year: 2024,
              description: 'Electric luxury sedan with autopilot',
              phone: '+998901234572',
              email: 'contact@tesla.uz',
              location: 'Tashkent',
              image: '/uploads/tesla-s.jpg',
            },
          ];

          for (const carData of sampleCars) {
            const { image, ...carFields } = carData;
            const car = await this.car.create({ data: carFields });
            
            // Create car image
            await this.carImage.create({
              data: {
                carId: car.id,
                imageUrl: image,
                order: 0,
              },
            });
          }
          console.log('✅ Sample cars created');
        }
      } catch (initError: any) {
        if (initError.code === 'P2021') {
          // P2021: Table does not exist - migrations haven't been run
          console.warn('⚠️  Database tables not found. Run migrations first:');
          console.warn('   npm run prisma:migrate');
          console.warn('');
          console.warn('The application will start, but database operations will fail.');
          console.warn('Run the migration command above to initialize the database.');
        } else {
          // Re-throw other errors
          throw initError;
        }
      }
    } catch (error) {
      console.error('Connection error:', error);
      throw error;
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}

