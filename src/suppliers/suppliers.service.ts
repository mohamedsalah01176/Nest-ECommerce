import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { CreateSupplierDto } from './dto/create-supplier.dto.js';
import { UpdateSupplierDto } from './dto/update-supplier.dto.js';
import { Repository } from 'typeorm';
import { Supplier } from './entities/supplier.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { AwsService } from '../aws/aws.service.js';
import { ResponseUtil } from '../common/utils/response.util.js';

@Injectable()
export class SuppliersService {

  constructor(
    @InjectRepository(Supplier) private readonly suppliersRepository:Repository<Supplier>,
    private readonly awsService:AwsService
  ){}


  async create(createSupplierDto: CreateSupplierDto,file:Express.Multer.File) {
    const supplier = await this.suppliersRepository.findOne({where:{name:createSupplierDto.name}});

    if(supplier) throw new ConflictException("Supplier aready exist");

    const uploadImage = await this.awsService.uploadImage(file);
    const newSupplier = await this.suppliersRepository.create({...createSupplierDto,image:uploadImage.key});

    await this.suppliersRepository.save(newSupplier);

    return ResponseUtil.success(
      "Supplier Created successfully",
      {
        newSupplier
      }
    )

  }

  async findAll() {
    const suppliers = await this.suppliersRepository.find();

    return ResponseUtil.success(
      "All Suppliers",
      {
        suppliers
      }
    )
  }

  async findOne(id: number) {
    const supplier = await this.checkFoundSupplier(id);

    return ResponseUtil.success(
      "Single Supplier",
      {
        supplier
      }
    )
  }

  async update(id: number, updateSupplierDto: UpdateSupplierDto,file:Express.Multer.File) {

    const supplier = await this.checkFoundSupplier(id);

    if(file){
      const updateImage = await this.awsService.updateImage(supplier.image,file);
      supplier.image = updateImage.key;
    } 

    await this.suppliersRepository.merge(supplier,updateSupplierDto);

    const newSupplier = await this.suppliersRepository.save(supplier);

    return ResponseUtil.success(
      "Supplier Updated successfully",
      {
        newSupplier
      }
    )
  }

  async remove(id: number) {
    const supplier = await this.checkFoundSupplier(id);

    await this.suppliersRepository.remove(supplier);

    await this.awsService.deleteImage(supplier.image);

    return ResponseUtil.success(
      "Supplier Deleted successfully",
    )

  }


  private async checkFoundSupplier(id:number){
    const supplier = await this.suppliersRepository.findOne({where:{id}});

    if(!supplier) throw new BadRequestException("Supplier Not Found");

    return supplier;
  }
}
