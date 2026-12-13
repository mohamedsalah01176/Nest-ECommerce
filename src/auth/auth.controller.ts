import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { LoginDTO } from './dto/login.dto.js';
import { CurrentUser } from '../decoraltors/current-user.decorator.js';
import type { JWTPayload } from '../users/interface/payload.js';
import { RegisterDTO } from './dto/register.dto.js';
import { ResetPasswordDTO } from './dto/reset-password.dto.js';
import { authGuard } from '../guards/auth.guard.js';
import {  VerifyCodeDTO } from './dto/verfiy-code.dto.js';
import { SetPasswordDTO } from './dto/set-password.dto.js';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post("register")
  register(@Body() registerUserDto: RegisterDTO) {
    return this.authService.register(registerUserDto)
  }

  @Post("login")
  login(@Body() loginUserDto: LoginDTO) {
    return this.authService.login(loginUserDto)
  }

  @Get("me")
  @UseGuards(authGuard)
  me(@CurrentUser() currentUser: JWTPayload) {
    console.log("currentUser",currentUser)
    return this.authService.me(currentUser.id as number)
  }

  @Post("reset-password")
  resetPasspord(@Body() resetPasswordDto:ResetPasswordDTO) { 
    return this.authService.resetPassword(resetPasswordDto.email)
  }
  
  @Post("verfy-code")
  @UseGuards(authGuard)
  verfiyCode(@Body() verifyCodeDto:VerifyCodeDTO,@CurrentUser() currentUser: JWTPayload) {
    return this.authService.verifyCode(verifyCodeDto.code,currentUser.id as number)
  }

  @Post("set-newpassword")
  @UseGuards(authGuard)
  setPassword(@Body() setPasswordDto:SetPasswordDTO,@CurrentUser() currentUser: JWTPayload) { 
    return this.authService.setNewPassword(setPasswordDto.newPassword,currentUser.id as number)
  }

}
