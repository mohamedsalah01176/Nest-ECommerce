import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";



export class ResetPasswordDTO{


    @IsEmail()
    @IsNotEmpty()
    email:string;

}