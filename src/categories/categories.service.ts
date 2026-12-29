import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { ResponseUtil } from '../common/utils/response.util.js';
import { AwsService } from '../aws/aws.service.js';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) private readonly categoryRepository:Repository<Category>,
    private readonly awsService:AwsService
  ){}


  async create(
    createCategoryDto: CreateCategoryDto,
    file:Express.Multer.File
  ) {
    await this.checkFoundCategory(createCategoryDto.name);

    const uploadImage = await this.awsService.uploadImage(file)
    const category = await this.categoryRepository.create({...createCategoryDto,image:uploadImage.key});

    await this.categoryRepository.save(category);

    return ResponseUtil.success(
      "Category Created successfully",
      {
        category
      }
    )

  }

  async findAll() {
    const categories= await this.categoryRepository.find();

    return ResponseUtil.success(
      "All Categories",
      {
        categories
      }
    )
  }

  async findOne(id: number) {
    const category= await this.categoryRepository.findOne({where:{id}});
    if(!category) throw new NotFoundException("Category Not Found");  
    return ResponseUtil.success(
      "single Category",
      {
        category
      }
    )
  }

  async update(
    id: number,
    updateCategoryDto: UpdateCategoryDto,
    file:Express.Multer.File
  ) {
    
    const categoryOld = await this.categoryRepository.findOneBy({ id });

    if (!categoryOld) {
      throw new NotFoundException("Category Not Found");
    }

    if (updateCategoryDto.name && updateCategoryDto.name !== categoryOld.name) {
      await this.checkFoundCategory(updateCategoryDto.name);
    }

    if(file){
      const uploadImage = await this.awsService.updateImage(categoryOld?.image as string,file);
      categoryOld.image = uploadImage.key;
    }
    
    await this.categoryRepository.merge(categoryOld as Category,updateCategoryDto);
    const category = await this.categoryRepository.save(categoryOld as Category);
    return ResponseUtil.success(
      "Category Updated successfully",
      {
        category
      }
    )
  }

  async remove(id: number) {
    const category = await this.categoryRepository.findOne({where:{id}})


    if (!category) {
      throw new NotFoundException("Category Not Found");
    }

    await this.categoryRepository.delete(id);

    await this.awsService.deleteImage(category.image);

    return ResponseUtil.success(
      "Category Deleted successfully",
    )
  }

  private async checkFoundCategory(name:string){
    const category= await this.categoryRepository.findOne({where:{name}});
    if(category) throw new ConflictException("Category aready exist"); 
    return category 
  }
}
