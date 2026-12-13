import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";



export class SetPasswordDTO{


    @IsString()
    @IsNotEmpty()
    newPassword:string;


}