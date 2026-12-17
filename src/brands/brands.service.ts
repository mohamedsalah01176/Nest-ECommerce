
import {
    ConflictException,
    Injectable,
    NotFoundException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Brand } from './entities/brand.entity.js';
import { CreateBrandDto } from './dto/create-brand.dto.js';
import { UpdateBrandDto } from './dto/update-brand.dto.js';

import { ResponseUtil } from '../common/utils/response.util.js';

@Injectable()
export class BrandsService {
    constructor(
        @InjectRepository(Brand)
        private readonly brandRepository: Repository<Brand>
    ) {}

    // Create Brand
    async create(createBrandDto: CreateBrandDto) {
        const brandExists = await this.brandRepository.findOneBy({
            name: createBrandDto.name
        });

        if (brandExists) {
            throw new ConflictException("Brand name already exists");
        }

        const newBrand = this.brandRepository.create(createBrandDto);

        const savedBrand = await this.brandRepository.save(newBrand);

        return ResponseUtil.success(
            "Brand Created successfully",
            { brand: savedBrand }
        );
    }

    // Find All Brands
    async findAll() {
        const brands = await this.brandRepository.find({
            order: {
                id: "DESC"
            }
        });

        return ResponseUtil.success(
            "All Brands",
            { brands }
        );
    }

    // Find One Brand
    async findOne(id: number) {
        const brand = await this.brandRepository.findOneBy({ id });

        if (!brand) {
            throw new NotFoundException("Brand not found");
        }

        return ResponseUtil.success(
            "Brand Found successfully",
            { brand }
        );
    }

    // Update Brand
    async update(id: number, updateBrandDto: UpdateBrandDto) {
        const brand = await this.brandRepository.findOneBy({ id });

        if (!brand) {
            throw new NotFoundException("Brand not found");
        }

        if (updateBrandDto.name) {
            const brandExists = await this.brandRepository.findOneBy({
                name: updateBrandDto.name
            });

            if (brandExists && brandExists.id !== id) {
                throw new ConflictException("Brand name already exists");
            }
        }

        Object.assign(brand, updateBrandDto);

        const updatedBrand = await this.brandRepository.save(brand);

        return ResponseUtil.success(
            "Brand Updated successfully",
            { brand: updatedBrand }
        );
    }

    // Remove Brand (Soft Delete)
    async remove(id: number) {
        const brand = await this.brandRepository.findOneBy({ id });

        if (!brand) {
            throw new NotFoundException("Brand not found");
        }

        await this.brandRepository.softDelete(id);

        return ResponseUtil.success(
            "Brand Deleted successfully"
        );
    }
}
