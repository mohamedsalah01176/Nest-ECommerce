import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, Query, DefaultValuePipe } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { authGuard } from '../guards/auth.guard.js';
import { AuthService } from './auth.service.js';
import {  LoginUserDTO } from './dto/login-user.dto.js';
import { Roles } from '../decoraltors/role.decorators.js';
import { RoleSystem } from '../enums/role.enum.js';
import { RolesGuard } from '../guards/roles.guard.js';
import { CurrentUser } from '../decoraltors/current-user.decorator.js';
import type { JWTPayload } from './interface/payload.js';

@Controller('api/users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly authservice:AuthService
  ) {}

  @Post("register")
  register(@Body() registerUserDto:CreateUserDto){
    return this.authservice.register(registerUserDto)
  }

  @Post("login")
  login(@Body() loginUserDto:LoginUserDTO){
    return this.authservice.login(loginUserDto)
  }


  @UseGuards(authGuard,RolesGuard)
  @Roles([RoleSystem.ADMIN])
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @UseGuards(authGuard)
  @Roles([RoleSystem.ADMIN])
  @Get()
  findAll(
    @Query('pageNumber', new DefaultValuePipe(1), ParseIntPipe)
    pageNumber: number,

    @Query('perPage', new DefaultValuePipe(10), ParseIntPipe)
    perPage: number,

  ) {
    return this.usersService.findAll(Number(pageNumber),Number(perPage));
  }

  @UseGuards(authGuard)
  @Get(':id')
  findOne(@Param('id',ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  @UseGuards(authGuard)
  @Patch(':id')
  update(@Param('id',ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto, @CurrentUser() currentUser:JWTPayload) {
    return this.usersService.update(id, updateUserDto,currentUser);
  }

  @UseGuards(authGuard)
  @Delete(':id')
  remove(@Param('id',ParseIntPipe) id: number , @CurrentUser() currentUser:JWTPayload) {
    return this.usersService.remove(id,currentUser);
  }
}
