import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, UseInterceptors, UploadedFile, BadRequestException, ParseFilePipe } from '@nestjs/common';
import { BrandsService } from './brands.service.js';
import { CreateBrandDto } from './dto/create-brand.dto.js';
import { UpdateBrandDto } from './dto/update-brand.dto.js';
import { authGuard } from '../guards/auth.guard.js';
import { RolesGuard } from '../guards/roles.guard.js';
import { Roles } from '../decoraltors/role.decorators.js';
import { RoleSystem } from '../enums/role.enum.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { uploadOptions } from '../aws/constants/options.js';

@Controller('api/brands')
@UseGuards(authGuard)
export class BrandsController {
  constructor(private readonly brandsService: BrandsService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])
  @UseInterceptors(FileInterceptor("image",uploadOptions))
  create(@
    Body() createBrandDto: CreateBrandDto,
    @UploadedFile(new ParseFilePipe({fileIsRequired: true,exceptionFactory: () => new BadRequestException("Brand image is required"),})) file: Express.Multer.File
  ) {

    if (!file) {
      throw new BadRequestException("Brand image is required");
    }

    return this.brandsService.create(createBrandDto,file);
  }

  @Get()
  findAll() {
    return this.brandsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: number) {
    return this.brandsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])
  @UseInterceptors(FileInterceptor("image", uploadOptions))
  update(
    @Param('id',ParseIntPipe) id: number,
     @Body() updateBrandDto: UpdateBrandDto,
    @UploadedFile() file: Express.Multer.File
  ) {
    return this.brandsService.update(id, updateBrandDto,file);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])
  remove(@Param('id',ParseIntPipe) id: number) {
    return this.brandsService.remove(id);
  }
}
