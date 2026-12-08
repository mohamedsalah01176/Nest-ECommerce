import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { User } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto.js';
import { LoginUserDTO } from './dto/login-user.dto.js';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { JWTPayload } from './interface/payload.js';
import { ResponseUtil } from '../common/utils/response.util.js';

@Injectable()
export class AuthService {

  constructor(
    @InjectRepository(User) private readonly userRepository:Repository<User>,
    private readonly jwtService:JwtService,
  ){}


  async register(body:CreateUserDto){

    const foundUser = await this.userRepository.findOne({where:{email:body.email}});

    if(foundUser) throw new BadRequestException("User Already exist ")

    const hashPassword = await this.generateHashPassword(body.password)

    const newUser =  await this.userRepository.save({...body,password:hashPassword})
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



  async login(body:LoginUserDTO){

    const foundUser = await this.checkUserFound(body.email);
    const comparePassword = await bcrypt.compare(body.password,foundUser.password);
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


  async checkUserFound(email:string){
    const user = await this.userRepository.findOne({where:{email:email}});

    if(!user) throw new NotFoundException("User  NOt Found ")

    return user;
  }


 async generateHashPassword(password:string):Promise<string>{
    return await bcrypt.hash(password,Number(process.env.BCRYPT_SALT_ROUNDS))
  }

  private async generateJwt(user:User):Promise<string>{

    const payload: JWTPayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };


    return this.jwtService.sign(payload)
  }

}
