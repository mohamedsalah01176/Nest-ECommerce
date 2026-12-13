import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";



export class VerifyCodeDTO{


    @IsString()
    @IsNotEmpty()
    code:string;

}