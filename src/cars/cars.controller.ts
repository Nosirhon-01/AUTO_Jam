import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { CarsService } from './cars.service';

@Controller('api/cars')
export class CarsController {
  constructor(private carsService: CarsService) {}

  @Get()
  async getAllCars(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '9',
  ) {
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 9));
    
    return await this.carsService.getAllCars(pageNum, limitNum);
  }

  @Get(':id')
  async getCarById(@Param('id') id: string) {
    const car = await this.carsService.getCarById(parseInt(id));
    if (!car) {
      throw new HttpException('Car not found', HttpStatus.NOT_FOUND);
    }
    return car;
  }

  @Post()
  async createCar(
    @Body() data: {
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
    },
  ) {
    try {
      // Validate required fields
      if (!data.name || !data.brand || !data.price || !data.year || !data.description || !data.phone || !data.email || !data.location) {
        throw new Error('All fields are required');
      }

      // Validate status if provided
      const validStatuses = ['NEW', 'TOP', 'SOLD'];
      if (data.status && !validStatuses.includes(data.status)) {
        throw new Error('Invalid status. Must be NEW,UNACTIVE TOP, or SOLD');
      }

      return await this.carsService.createCar(data);
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Patch(':id')
  async updateCar(
    @Param('id') id: string,
    @Body() data: any,
  ) {
    try {
      return await this.carsService.updateCar(parseInt(id), data);
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Delete(':id')
  async deleteCar(@Param('id') id: string) {
    try {
      return await this.carsService.deleteCar(parseInt(id));
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Post(':id/images')
  async addCarImages(
    @Param('id') id: string,
    @Body() data: { imageUrls: string[] },
  ) {
    try {
      return await this.carsService.addCarImages(parseInt(id), data.imageUrls);
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }

  @Delete('images/:imageId')
  async deleteCarImage(@Param('imageId') imageId: string) {
    try {
      return await this.carsService.deleteCarImage(parseInt(imageId));
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }
}
