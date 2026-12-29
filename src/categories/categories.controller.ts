import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, UploadedFile, UseInterceptors, ParseFilePipe, BadRequestException } from '@nestjs/common';
import { CategoriesService } from './categories.service.js';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { authGuard } from '../guards/auth.guard.js';
import { RolesGuard } from '../guards/roles.guard.js';
import { Roles } from '../decoraltors/role.decorators.js';
import { RoleSystem } from '../enums/role.enum.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { uploadOptions } from '../aws/constants/options.js';

@Controller('api/categories')
@UseGuards(authGuard)
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])
  @UseInterceptors(FileInterceptor("image",uploadOptions))
  create(
    @Body() createCategoryDto: CreateCategoryDto,
    @UploadedFile(new ParseFilePipe({fileIsRequired: true,exceptionFactory: () => new BadRequestException("Category image is required"),})) file:Express.Multer.File
  ) {
    return this.categoriesService.create(createCategoryDto,file);
  }

  @Get()
  findAll() {
    return this.categoriesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: number) {
    return this.categoriesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])
  @UseInterceptors(FileInterceptor("image",uploadOptions))
  update(
    @Param('id',ParseIntPipe) id: number,
    @Body() updateCategoryDto: UpdateCategoryDto,
    @UploadedFile() file:Express.Multer.File
  ) {
    return this.categoriesService.update(id, updateCategoryDto,file);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])
  remove(@Param('id',ParseIntPipe) id: number) {
    return this.categoriesService.remove(id);
  }
}
