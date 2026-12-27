import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCouponDto } from './dto/create-coupon.dto.js';
import { UpdateCouponDto } from './dto/update-coupon.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Coupon } from './entities/coupon.entity.js';
import { Repository } from 'typeorm';
import { ResponseUtil } from '../common/utils/response.util.js';
import { DiscountType } from '../enums/discount.enum.js';

@Injectable()
export class CouponsService {

  constructor(
    @InjectRepository(Coupon) private readonly couponRepository:Repository<Coupon>
  ){}


  async create(createCouponDto: CreateCouponDto) {

    const {
            code,
            discountType,
            discountValue,
            expiresAt,
            usageLimit
        } = createCouponDto;

    await this.checkCouponExists(code);

    if(discountValue<0) throw new BadRequestException("Discount value must be greater than zero");

    if(discountType === DiscountType.PERCENTAGE && discountValue > 100)
      throw new BadRequestException("Percentage discount cannot exceed 100");

    if(discountValue <= 0) 
      throw new BadRequestException("Discount value must be greater than zero");

    if(new Date(expiresAt) <= new Date()) 
      throw new BadRequestException("Expiration date must be in the future");

    if(usageLimit !== undefined && usageLimit <=0  )
      throw new BadRequestException("Usage limit must be greater than zero")

    const newCoupon = await this.couponRepository.create({
      ...createCouponDto,
      code:code.toUpperCase()
    });

    const savedCoupon = await this.couponRepository.save(newCoupon);

    return ResponseUtil.success(
      "Coupon Created successfully",
      { coupon: savedCoupon }
    )

  }

  async findAll() {
    const coupons = await this.couponRepository.find();

    return ResponseUtil.success(
            "All Coupons",
            { coupons }
        );
  }

  async findOne(id: number) {
    const coupon = await this.checkCouponFound(id);

        return ResponseUtil.success(
            "Coupon Found successfully",
            { coupon }
        );
  }

  async update(id: number, updateCouponDto: UpdateCouponDto) {
    const coupon = await this.checkCouponFound(id);

    if (updateCouponDto.code) {
        const couponExists = await this.couponRepository.findOneBy({
            code: updateCouponDto.code.toUpperCase()
        });

        if (couponExists && couponExists.id !== id) {
            throw new ConflictException("Coupon code already exists");
        }

        updateCouponDto.code = updateCouponDto.code.toUpperCase();
    }

    const discountType =
        updateCouponDto.discountType ?? coupon.discountType;

    const discountValue =
        updateCouponDto.discountValue ?? coupon.discountValue;

    if (
        discountType === DiscountType.PERCENTAGE &&
        discountValue > 100
    ) {
        throw new BadRequestException(
            "Percentage discount cannot exceed 100"
        );
    }

    if (discountValue <= 0) {
        throw new BadRequestException(
            "Discount value must be greater than zero"
        );
    }

    if (
        updateCouponDto.expiresAt &&
        new Date(updateCouponDto.expiresAt) <= new Date()
    ) {
        throw new BadRequestException(
            "Expiration date must be in the future"
        );
    }

    if (
        updateCouponDto.usageLimit !== undefined &&
        updateCouponDto.usageLimit <= 0
    ) {
        throw new BadRequestException(
            "Usage limit must be greater than zero"
        );
    }

    Object.assign(coupon, updateCouponDto);

    const updatedCoupon = await this.couponRepository.save(coupon);

    return ResponseUtil.success(
        "Coupon Updated successfully",
        { coupon: updatedCoupon }
    );
  }

  async remove(id: number) {

    await this.checkCouponFound(id)
    
    return ResponseUtil.success(
            "Coupon Deleted successfully",
        );
  }


  private async checkCouponExists(code:string){
    const coupon =await this.couponRepository.findOne({where:{code}});

    if(coupon) throw  new ConflictException("Coupon code already exists");

    return coupon;
  }

  private async checkCouponFound(id:number){
    const coupon =await this.couponRepository.findOne({where:{id}});

    if(!coupon) throw new NotFoundException("Coupon not found");

    return coupon;
  }

}
