import { IsNotEmpty, IsNumber, IsString, MaxLength } from "class-validator";

export class CreateSubCategoryDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(20)
    name: string;

    
    @IsNumber()
    @IsNotEmpty()
    categoryId: number;
}
