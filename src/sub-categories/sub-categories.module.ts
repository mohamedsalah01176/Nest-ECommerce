import { Module } from '@nestjs/common';
import { SubCategoriesService } from './sub-categories.service.js';
import { SubCategoriesController } from './sub-categories.controller.js';
import { SubCategory } from './entities/sub-category.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesModule } from '../categories/categories.module.js';
import { Category } from '../categories/entities/category.entity.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([SubCategory,Category]),
    CategoriesModule,
    UsersModule
  ],
  controllers: [SubCategoriesController],
  providers: [SubCategoriesService],
})
export class SubCategoriesModule {}
