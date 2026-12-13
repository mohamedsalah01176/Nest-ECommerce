import { Module } from '@nestjs/common';
import { SubCategoriesService } from './sub-categories.service.js';
import { SubCategoriesController } from './sub-categories.controller.js';
import { SubCategory } from './entities/sub-category.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forFeature([SubCategory]),

  ],
  controllers: [SubCategoriesController],
  providers: [SubCategoriesService],
})
export class SubCategoriesModule {}
