import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile, ParseIntPipe, ParseFilePipe, BadRequestException } from '@nestjs/common';
import { SuppliersService } from './suppliers.service.js';
import { CreateSupplierDto } from './dto/create-supplier.dto.js';
import { UpdateSupplierDto } from './dto/update-supplier.dto.js';
import { authGuard } from '../guards/auth.guard.js';
import { RolesGuard } from '../guards/roles.guard.js';
import { Roles } from '../decoraltors/role.decorators.js';
import { RoleSystem } from '../enums/role.enum.js';
import { FileInterceptor } from '@nestjs/platform-express';
import { uploadOptions } from '../aws/constants/options.js';

@Controller('api/suppliers')
@UseGuards(authGuard)
export class SuppliersController {
  constructor(private readonly suppliersService: SuppliersService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])
  @UseInterceptors(FileInterceptor("image",uploadOptions))
  create(
    @Body() createSupplierDto: CreateSupplierDto,
    @UploadedFile(new ParseFilePipe({fileIsRequired: true,exceptionFactory: () => new BadRequestException("Supplier image is required"),})) file:Express.Multer.File
  ) {
    return this.suppliersService.create(createSupplierDto,file);
  }

  @Get()
  findAll() {
    return this.suppliersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: number) {
    return this.suppliersService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])
  @UseInterceptors(FileInterceptor("image",uploadOptions))
  update(
    @Param('id',ParseIntPipe) id: number, 
    @Body() updateSupplierDto: UpdateSupplierDto,
    @UploadedFile() file:Express.Multer.File
  ) {
    return this.suppliersService.update(id, updateSupplierDto,file);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles([RoleSystem.ADMIN])
  remove(@Param('id',ParseIntPipe) id: number) {
    return this.suppliersService.remove(id);
  }
}
