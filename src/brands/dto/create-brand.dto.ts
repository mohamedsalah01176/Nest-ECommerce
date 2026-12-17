import { IsNotEmpty, IsString, MaxLength, maxLength, MinLength } from "class-validator";

export class CreateBrandDto {

    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    @MaxLength(30)
    name:string;

    @IsString()
    image:string;
}
