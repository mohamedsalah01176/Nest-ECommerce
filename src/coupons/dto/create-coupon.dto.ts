
import {
    IsEnum,
    IsNotEmpty,
    IsNumber,
    IsString,
    IsDateString,
    IsOptional,
    IsBoolean,
    Min,
    Max,
    MaxLength
} from "class-validator";
import { DiscountType } from "../../enums/discount.enum.js";


export class CreateCouponDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    code: string;

    @IsEnum(DiscountType)
    @IsNotEmpty()
    discountType: DiscountType;

    @IsNumber()
    @IsNotEmpty()
    @Min(0)
    discountValue: number;

    @IsNumber()
    @IsOptional()
    @Min(0)
    minimumOrderAmount?: number;

    @IsNumber()
    @IsOptional()
    @Min(0)
    maximumDiscountAmount?: number;

    @IsNumber()
    @IsOptional()
    @Min(1)
    usageLimit?: number;

    @IsDateString()
    @IsNotEmpty()
    expiresAt: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;
}
