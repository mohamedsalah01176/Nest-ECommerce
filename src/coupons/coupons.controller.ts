import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { CouponsService } from './coupons.service.js';
import { CreateCouponDto } from './dto/create-coupon.dto.js';
import { UpdateCouponDto } from './dto/update-coupon.dto.js';
import { authGuard } from '../guards/auth.guard.js';
import { RolesGuard } from '../guards/roles.guard.js';
import { Roles } from '../decoraltors/role.decorators.js';
import { RoleSystem } from '../enums/role.enum.js';

@Controller('api/coupons')
@UseGuards(authGuard,RolesGuard)
export class CouponsController {
  constructor(private readonly couponsService: CouponsService) {}
  
  @Post()
  @Roles([RoleSystem.ADMIN])
  create(@Body() createCouponDto: CreateCouponDto) {
    return this.couponsService.create(createCouponDto);
  }
  
  @Get()
  @Roles([RoleSystem.ADMIN])
  findAll() {
    return this.couponsService.findAll();
  }

  @Get(':id')
  @Roles([RoleSystem.ADMIN])
  findOne(@Param('id',ParseIntPipe) id: number) {
    return this.couponsService.findOne(id);
  }

  @Patch(':id')
  @Roles([RoleSystem.ADMIN])
  update(@Param('id',ParseIntPipe) id: number, @Body() updateCouponDto: UpdateCouponDto) {
    return this.couponsService.update(id, updateCouponDto);
  }

  @Delete(':id')
  @Roles([RoleSystem.ADMIN])
  remove(@Param('id',ParseIntPipe) id: number) {
    return this.couponsService.remove(id);
  }
}
