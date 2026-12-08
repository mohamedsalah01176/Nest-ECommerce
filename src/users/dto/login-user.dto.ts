import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";



export class LoginUserDTO{


    @IsEmail()
    @IsNotEmpty()
    email:string;

    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(255)
    password:string;
}