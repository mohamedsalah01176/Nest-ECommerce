import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { LoginDTO } from './dto/login.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity.js';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { JWTPayload } from '../users/interface/payload.js';
import * as bcrypt from 'bcrypt';
import { ResponseUtil } from '../common/utils/response.util.js';
import { UsersService } from '../users/users.service.js';
import { RegisterDTO } from './dto/register.dto.js';
import { MailService } from '../mail/mail.service.js';
import { randomInt } from 'crypto';


@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly userService: UsersService,
    private readonly mailService:MailService
  ) { }

  async register(body: RegisterDTO) {

    const foundUser = await this.userRepository.findOne({ where: { email: body.email } });

    if (foundUser) throw new BadRequestException("User Already exist ")

    const hashPassword = await this.userService.generateHashPassword(body.password)

    const newUser = await this.userRepository.save({ ...body, password: hashPassword })
    const token = await this.generateJwt(newUser)

    return ResponseUtil.success(
      'User registered successfully',
      {
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
        accessToken: token,
      },
    )
  }



  async login(body: LoginDTO) {

    const foundUser = await this.checkUserFound(body.email);
    const comparePassword = await bcrypt.compare(body.password, foundUser.password);
    if (!comparePassword) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const token = await this.generateJwt(foundUser);

    return ResponseUtil.success(
      'User Logined successfully',
      {
        user: {
          id: foundUser.id,
          name: foundUser.name,
          email: foundUser.email,
          role: foundUser.role,
        },
        accessToken: token,
      },
    )

  }


  async me(userId: number) {
    return await this.userService.findUser(userId);
  }

  async resetPassword(email: string) {
    const user = await this.checkUserFound(email);

    const verificationCode = randomInt(100000, 1000000).toString();

    user.verificationCode = verificationCode;
    user.resetPasswordCodeExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    user.isResetPasswordVerified=true;

    await this.mailService.sendVerificationCode(user.email,verificationCode);

    const verificationToken = await this.generateJwt(user)

    await this.userRepository.save(user)
    return ResponseUtil.success(
      'Password reset code sent successfully',
      {
        access_token:verificationToken
      }
    );

  }

  async verifyCode(code:string,userId: number) {
    const user = await this.userService.findUser(userId);

    if(!user.verificationCode  )  throw new BadRequestException('Verification code not found');
    
    if( user.isResetPasswordVerified === false )  throw new BadRequestException('Please verify your code first');


    if (user.verificationCode !== code)  throw new BadRequestException('Invalid verification code');
    
    if (
      !user.resetPasswordCodeExpiresAt ||
      user.resetPasswordCodeExpiresAt < new Date()
    )  throw new BadRequestException('Verification code has expired');

    user.verificationCode = "";
    user.resetPasswordCodeExpiresAt=null;
    await this.userRepository.save(user)

    const verificationToken = await this.generateJwt(user)

     return ResponseUtil.success(
      'verification code verified successfully',
      {
        access_token:verificationToken
      }
    );
  }

  async setNewPassword(newPassword:string,userId:number){
    const user = await this.userService.findUser(userId);

    if(user.verificationCode  || user.isResetPasswordVerified === false )  throw new BadRequestException('Please verify your code first');

    const hashPassword = await this.userService.generateHashPassword(newPassword);

    user.password=hashPassword;
    user.resetPasswordCodeExpiresAt = null;
    user.isResetPasswordVerified=false;

    await this.userRepository.save(user);

    return ResponseUtil.success(
      "Password reset successfully"
    )

  }





  async checkUserFound(email: string) {
    const user = await this.userRepository.findOne({ where: { email: email } });

    if (!user) throw new NotFoundException("User  NOt Found ")

    return user;
  }

  private async generateJwt(user: User): Promise<string> {

    const payload: JWTPayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };


    return this.jwtService.sign(payload)
  }


}
