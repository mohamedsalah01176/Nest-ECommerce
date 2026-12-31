
import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTaxDto } from './dto/create-tax.dto.js';
import { UpdateTaxDto } from './dto/update-tax.dto.js';
import { Taxes } from './entities/tax.entity.js';

@Injectable()
export class TaxesService {
    constructor(
        @InjectRepository(Taxes)
        private readonly taxRepository: Repository<Taxes>,
    ) {}

    async create(createTaxDto: CreateTaxDto) {
        const existingTax = await this.taxRepository.findOne({
            where: { name: createTaxDto.name },
        });

        if (existingTax) {
            throw new ConflictException('Tax already exists');
        }

        const tax = this.taxRepository.create(createTaxDto);

        return await this.taxRepository.save(tax);
    }

    async findAll() {
        return await this.taxRepository.find();
    }

    async findOne(id: number) {
        const tax = await this.taxRepository.findOne({
            where: { id },
        });

        if (!tax) {
            throw new NotFoundException('Tax Not Found');
        }

        return tax;
    }

    async update(id: number, updateTaxDto: UpdateTaxDto) {
        const tax = await this.findOne(id);

        Object.assign(tax, updateTaxDto);

        return await this.taxRepository.save(tax);
    }

    async remove(id: number) {
        const tax = await this.findOne(id);

        return await this.taxRepository.remove(tax);
    }

    async getActiveTax() {
        const tax = await this.taxRepository.findOne({
            where: { isActive: true },
        });

        if (!tax) {
            throw new NotFoundException('No Active Tax Found');
        }

        return tax;
    }

    async calculateTax(amount: number) {
        const tax = await this.getActiveTax();

        const taxAmount = (amount * Number(tax.rate)) / 100;

        return {
            taxRate: Number(tax.rate),
            taxAmount: Number(taxAmount.toFixed(2)),
            total: Number((amount + taxAmount).toFixed(2)),
        };
    }
}
