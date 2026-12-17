import { Module } from '@nestjs/common';
import { BrandsService } from './brands.service.js';
import { BrandsController } from './brands.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Brand } from './entities/brand.entity.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports:[TypeOrmModule.forFeature([Brand]),UsersModule],
  controllers: [BrandsController],
  providers: [BrandsService],
})
export class BrandsModule {}
