import { Module } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { User } from './entities/user.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './auth.service.js';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Module({
  imports:[
    TypeOrmModule.forFeature([User]),
    JwtModule.registerAsync({
      inject:[ConfigService],
      useFactory:(config:ConfigService)=>{
        return{
          global:true,
          secret:config.get("JWT_SECRET"),
          signOptions:{expiresIn: config.get("JWT_EXPIRESIN")}
        }
      }
    })
  ],
  controllers: [UsersController],
  providers: [UsersService,AuthService],
})
export class UsersModule {}
