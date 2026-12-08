import { RoleSystem } from "../../enums/role.enum.js"

export interface JWTPayload{
    id?:number,
    name?:string,
    email?:string
    role:RoleSystem
}