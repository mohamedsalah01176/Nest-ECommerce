import {
    IsEmail,
    IsEnum,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsPhoneNumber,
    IsString,
    Max,
    MaxLength,
    Min,
    MinLength,
} from "class-validator";
import { GenderSystem } from "../../enums/user-gender.enum.js";
import { RoleSystem } from "../../enums/role.enum.js";

export class CreateUserDto {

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

    @IsInt()
    @Min(18)
    @Max(120)
    age: number;


    @IsPhoneNumber("EG")
    phone: string;

    @IsEnum(GenderSystem)
    gender: GenderSystem;

    @IsOptional()
    @IsString()
    avatar?: string;

    @IsOptional()
    @IsString()
    @MaxLength(255)
    address?: string;

    @IsOptional()
    @IsEnum(RoleSystem)
    role?: RoleSystem;
}
