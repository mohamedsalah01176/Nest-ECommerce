import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { Roles } from '../decoraltors/role.decorators.js';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class RolesGuard implements CanActivate {

  constructor(
    private readonly reflactor:Reflector,
    private readonly userService:UsersService
  ){}
  async canActivate(
    context: ExecutionContext,
  ){

    const roles = this.reflactor.get(Roles , context.getHandler());

    const request = context.switchToHttp().getRequest();

    const reqUser = request.user;

    if(!roles || !reqUser) return false;

    // const user = await this.userService.findOne(reqUser.id);


    // if(!user) return false;
    // if(!roles.includes(user.role)) return false

    return true;
  }
}
