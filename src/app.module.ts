import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { MailModule } from './mail/mail.module.js';
import { CategoriesModule } from './categories/categories.module.js';
import { SubCategoriesModule } from './sub-categories/sub-categories.module.js';
import { JwtModule } from '@nestjs/jwt';
import { StringValue } from 'ms';
import { BrandsModule } from './brands/brands.module.js';
import { CouponsModule } from './coupons/coupons.module.js';
import { AwsModule } from './aws/aws.module.js';
import { SuppliersModule } from './suppliers/suppliers.module.js';
import { TaxesModule } from './taxes/taxes.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    JwtModule.registerAsync({
      global: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>("JWT_SECRET"),
        signOptions: {
          expiresIn: config.getOrThrow<StringValue>("JWT_EXPIRESIN")
        },
      }),
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_DATABASE'),
        autoLoadEntities: true,
        synchronize: process.env.NODE_ENV !== 'production',
      }),
    }),
    ConfigModule.forRoot({
      isGlobal:true,
      envFilePath:process.env.NODE_ENV !== "production"?`.env.${process.env.NODE_ENV }`:".env"
    }),
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com
    ObserveModule.forRoot({
      appKey: 'YOUR_APP_KEY',
      appSecret: 'YOUR_APP_SECRET',
      serviceId: 'nest-ecommerce',
    }),
    UsersModule,
    AuthModule,
    MailModule,
    CategoriesModule,
    SubCategoriesModule,
    BrandsModule,
    CouponsModule,
    AwsModule,
    SuppliersModule,
    TaxesModule
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
