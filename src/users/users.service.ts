import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ResponseUtil } from '../common/utils/response.util.js';
import { JWTPayload } from './interface/payload.js';
import { RoleSystem } from '../enums/role.enum.js';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User) private readonly userRepository:Repository<User>,
    private readonly jwtService:JwtService,
  ){}

  async create(createUserDto: CreateUserDto) {

    await this.checkEmailExists(createUserDto.email);

    try{
      const hashPassword=await this.generateHashPassword(createUserDto.password);
      const newUser = this.userRepository.create({
      ...createUserDto,
      password: hashPassword,
    });

    const savedUser = await this.userRepository.save(newUser);

      return ResponseUtil.success(
        "User Created successfully",
        {user:savedUser}
      )

    }catch(error){
      throw error;
    }
  }

  async findAll(pageNumber:number,perPage:number) {
    const users= await this.userRepository.find({
      skip:perPage * (pageNumber -1),
      take:perPage
    })

    return ResponseUtil.success(
      "All User",
        {
          user:users,
          page:pageNumber,
          perPage
        }
    )
  }

  async findUser(id: number) {
    const user = await this.userRepository.findOne({where:{id}})

    if(!user) throw new NotFoundException("User Not Found");

    return user;
  }


  async update(id: number, updateUserDto: UpdateUserDto, currentUser:JWTPayload) {
    const user = await this.findUser(id);

    this.checkUserPermission(user, currentUser);

    if(updateUserDto.password) updateUserDto.password = await this.generateHashPassword(updateUserDto.password)
    await this.userRepository.merge(user,updateUserDto);
    const updatedUser = await this.userRepository.save(user);

    return ResponseUtil.success(
      "User Updated successfully",
        {user:updatedUser}
    )

  }

  async remove(id: number,currentUser:JWTPayload) {
    const user = await this.findUser(id);

    await this.checkUserPermission(user, currentUser);

    await this.userRepository.remove(user);

    return ResponseUtil.success(
      "User Deleted Successfully"
    )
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


   private async checkEmailExists(email: string){
    const user= await this.userRepository.findOne({
      where: { email },
    });

    if(user) throw new ConflictException('Email already exists')

    return user;
  }

  private checkUserPermission(user:User,currentUser:JWTPayload){
    if(currentUser.id !== user.id && currentUser.role !== RoleSystem.ADMIN) 
      throw new ForbiddenException(
        'You are not allowed to delete this user',
      );
  }

}
