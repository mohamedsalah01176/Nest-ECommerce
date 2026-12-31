import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, Max, MaxLength, Min } from "class-validator";

export class CreateTaxDto {


    @IsString()
    @MaxLength(50)
    @IsNotEmpty()
    name:string;

    @IsNumber({maxDecimalPlaces:2})
    @Min(0)
    @Max(100)
    rate:number;

    @IsOptional()
    @IsBoolean()
    isActive:boolean
}
