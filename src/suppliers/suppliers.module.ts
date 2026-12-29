import { Module } from '@nestjs/common';
import { SuppliersService } from './suppliers.service.js';
import { SuppliersController } from './suppliers.controller.js';
import { UsersModule } from '../users/users.module.js';
import { AwsModule } from '../aws/aws.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Supplier } from './entities/supplier.entity.js';

@Module({
  imports:[
    TypeOrmModule.forFeature([Supplier]),
    UsersModule,
    AwsModule
  ],
  controllers: [SuppliersController],
  providers: [SuppliersService],
})
export class SuppliersModule {}
