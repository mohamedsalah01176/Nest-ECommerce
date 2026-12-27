import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateBrandDto {

    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    @MaxLength(30)
    name:string;
}
