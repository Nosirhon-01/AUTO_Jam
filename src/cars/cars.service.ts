import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class CarsService {
  constructor(private prisma: PrismaService) {}

  async getAllCars(page: number = 1, limit: number = 9) {
    const skip = (page - 1) * limit;
    
    const [cars, total] = await Promise.all([
      this.prisma.car.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          images: {
            orderBy: { order: 'asc' },
          },
        },
      }),
      this.prisma.car.count(),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: cars,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };
  }

  async getCarById(id: number) {
    const car = await this.prisma.car.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
      },
    });

    return car;
  }

  async createCar(data: {
    name: string;
    brand: string;
    price: number;
    year: number;
    mileage?: number;
    fuelType?: string;
    transmission?: string;
    description: string;
    phone: string;
    email: string;
    location: string;
    status?: string;
    imageUrls?: string[];
  }) {
    const { imageUrls, status = 'NEW', ...carData } = data;

    const car = await this.prisma.car.create({
      data: {
        ...carData,
        status,
      },
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
      },
    });

    if (imageUrls && imageUrls.length > 0) {
      await this.prisma.carImage.createMany({
        data: imageUrls.map((url, index) => ({
          carId: car.id,
          imageUrl: url,
          order: index,
        })),
      });
    }

    return this.getCarById(car.id);
  }

  async updateCar(
    id: number,
    data: Partial<{
      name: string;
      brand: string;
      price: number;
      year: number;
      mileage: number;
      description: string;
      phone: string;
      email: string;
      location: string;
    }>,
  ) {
    return this.prisma.car.update({
      where: { id },
      data,
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
      },
    });
  }

  async deleteCar(id: number) {
    return this.prisma.car.delete({
      where: { id },
    });
  }

  async addCarImages(carId: number, imageUrls: string[]) {
    const existingImages = await this.prisma.carImage.findMany({
      where: { carId },
    });

    await this.prisma.carImage.createMany({
      data: imageUrls.map((url, index) => ({
        carId,
        imageUrl: url,
        order: existingImages.length + index,
      })),
    });

    return this.getCarById(carId);
  }

  async deleteCarImage(imageId: number) {
    await this.prisma.carImage.delete({
      where: { id: imageId },
    });

    return { success: true };
  }
}
