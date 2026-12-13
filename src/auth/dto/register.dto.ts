import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, MaxLength, MinLength } from "class-validator";
import { GenderSystem } from "../../enums/user-gender.enum.js";
import { RoleSystem } from "../../enums/role.enum.js";



export class RegisterDTO{

    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    @MaxLength(30)
    name:string;

    @IsEmail()
    @IsNotEmpty()
    email:string;

    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(255)
    password:string;

    @IsPhoneNumber("EG")
        phone: string;
    
    @IsEnum(GenderSystem)
    gender: GenderSystem;

    @IsOptional()
    @IsEnum([RoleSystem.USER,RoleSystem.SALLER])
    role: RoleSystem;
}