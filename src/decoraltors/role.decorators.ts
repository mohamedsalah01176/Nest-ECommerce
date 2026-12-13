import { Reflector } from "@nestjs/core";
import { RoleSystem } from "../enums/role.enum.js";


export const Roles = Reflector.createDecorator<RoleSystem[]>()