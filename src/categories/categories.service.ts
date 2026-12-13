import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { ResponseUtil } from '../common/utils/response.util.js';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category) private readonly categoryRepository:Repository<Category>
  ){}


  async create(createCategoryDto: CreateCategoryDto) {
    await this.checkFoundCategory(createCategoryDto.name);

    const category = await this.categoryRepository.create(createCategoryDto);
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

  async update(id: number, updateCategoryDto: UpdateCategoryDto) {
    const categoryOld=(await this.findOne(id)).data?.category;

    
    this.categoryRepository.merge(categoryOld as Category,updateCategoryDto);
    const category = await this.categoryRepository.save(categoryOld as Category);
    return ResponseUtil.success(
      "Category Updated successfully",
      {
        category
      }
    )
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.categoryRepository.delete(id);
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
