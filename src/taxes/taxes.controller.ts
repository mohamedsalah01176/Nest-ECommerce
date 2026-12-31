import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { TaxesService } from './taxes.service.js';
import { CreateTaxDto } from './dto/create-tax.dto.js';
import { UpdateTaxDto } from './dto/update-tax.dto.js';
import { authGuard } from '../guards/auth.guard.js';
import { RolesGuard } from '../guards/roles.guard.js';
import { Roles } from '../decoraltors/role.decorators.js';
import { RoleSystem } from '../enums/role.enum.js';

@Controller('taxes')
@UseGuards(authGuard,RolesGuard)
export class TaxesController {
  constructor(private readonly taxesService: TaxesService) {}
  
  @Post()
  @Roles([RoleSystem.ADMIN])
  create(@Body() createTaxDto: CreateTaxDto) {
    return this.taxesService.create(createTaxDto);
  }

  @Get()
  @Roles([RoleSystem.ADMIN])
  findAll() {
    return this.taxesService.findAll();
  }

  @Get(':id')
  @Roles([RoleSystem.ADMIN])
  findOne(@Param('id', ParseIntPipe) id: number) {
      return this.taxesService.findOne(id);
  }

  @Patch(':id')
  @Roles([RoleSystem.ADMIN])
  update(
      @Param('id', ParseIntPipe) id: number,
      @Body() updateTaxDto: UpdateTaxDto,
  ) {
      return this.taxesService.update(id, updateTaxDto);
  }

  @Delete(':id')
  @Roles([RoleSystem.ADMIN])
  remove(@Param('id', ParseIntPipe) id: number) {
      return this.taxesService.remove(id);
  }
}
