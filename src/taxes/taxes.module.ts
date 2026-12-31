import { Module } from '@nestjs/common';
import { TaxesService } from './taxes.service.js';
import { TaxesController } from './taxes.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Taxes } from './entities/tax.entity.js';
import { UsersModule } from '../users/users.module.js';

@Module({
  imports:[
    TypeOrmModule.forFeature([Taxes]),
    UsersModule
  ],
  controllers: [TaxesController],
  providers: [TaxesService],
})
export class TaxesModule {}
