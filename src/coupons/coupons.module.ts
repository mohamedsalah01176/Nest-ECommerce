import { Module } from '@nestjs/common';
import { CouponsService } from './coupons.service.js';
import { CouponsController } from './coupons.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Coupon } from './entities/coupon.entity.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports:[
    TypeOrmModule.forFeature([Coupon]),
    UsersModule
  ],
  controllers: [CouponsController],
  providers: [CouponsService],
})
export class CouponsModule {}
