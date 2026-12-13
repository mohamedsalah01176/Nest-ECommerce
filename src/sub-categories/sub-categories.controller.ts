import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { SubCategoriesService } from './sub-categories.service.js';
import { CreateSubCategoryDto } from './dto/create-sub-category.dto.js';
import { UpdateSubCategoryDto } from './dto/update-sub-category.dto.js';
import { authGuard } from '../guards/auth.guard.js';
import { RolesGuard } from '../guards/roles.guard.js';
import { Roles } from '../decoraltors/role.decorators.js';
import { RoleSystem } from '../enums/role.enum.js';

@Controller('api/sub-categories')
@UseGuards(authGuard)
export class SubCategoriesController {
  constructor(private readonly subCategoriesService: SubCategoriesService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])
  create(@Body() createSubCategoryDto: CreateSubCategoryDto) {
    return this.subCategoriesService.create(createSubCategoryDto);
  }

  @Get()
  findAll() {
    return this.subCategoriesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: number) {
    return this.subCategoriesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])
  update(@Param('id',ParseIntPipe) id: number, @Body() updateSubCategoryDto: UpdateSubCategoryDto) {
    return this.subCategoriesService.update(id, updateSubCategoryDto);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])  
  remove(@Param('id',ParseIntPipe) id: number) {
    return this.subCategoriesService.remove(id);
  }
}
