import { IsNotEmpty, IsString, IsUrl, MaxLength } from "class-validator";

export class CreateSupplierDto {

    @IsString()
    @MaxLength(20)
    @IsNotEmpty()
    name:string;
    
    @IsUrl()
    @IsNotEmpty()
    url:string
}
