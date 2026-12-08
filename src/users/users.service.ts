import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuthService } from './auth.service.js';
import { ResponseUtil } from '../common/utils/response.util.js';
import { JWTPayload } from './interface/payload.js';
import { RoleSystem } from '../enums/role.enum.js';
import { skip } from 'node:test';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User) private readonly userRepository:Repository<User>,
    private readonly authService:AuthService
  ){}

  async create(createUserDto: CreateUserDto) {

    await this.checkEmailExists(createUserDto.email);

    try{
      const hashPassword=await this.authService.generateHashPassword(createUserDto.password);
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

  async findOne(id: number) {
    const user = await this.userRepository.findOne({where:{id}})

    if(!user) throw new NotFoundException("User Not Found");

    return user;
  }


  async update(id: number, updateUserDto: UpdateUserDto, currentUser:JWTPayload) {
    const user = await this.findOne(id);

    this.checkUserPermission(user, currentUser);

    if(updateUserDto.password) updateUserDto.password = await this.authService.generateHashPassword(updateUserDto.password)
    await this.userRepository.merge(user,updateUserDto);
    const updatedUser = await this.userRepository.save(user);

    return ResponseUtil.success(
      "User Updated successfully",
        {user:updatedUser}
    )

  }

  async remove(id: number,currentUser:JWTPayload) {
    const user = await this.findOne(id);

    await this.checkUserPermission(user, currentUser);

    await this.userRepository.remove(user);

    return ResponseUtil.success(
      "User Deleted Successfully"
    )
  }


   private async checkEmailExists(email: string){
    const user= await this.userRepository.findOne({
      where: { email },
    });

    if(user) throw new ConflictException('Email already exists')

    return user;
  }

  private checkUserPermission(user:User,currentUser:JWTPayload){
    console.log("currentUser",currentUser);
    console.log("user",user)
    if(currentUser.id !== user.id && currentUser.role !== RoleSystem.ADMIN) 
      throw new ForbiddenException(
        'You are not allowed to delete this user',
      );
  }
}
