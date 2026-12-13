import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSubCategoryDto } from './dto/create-sub-category.dto.js';
import { UpdateSubCategoryDto } from './dto/update-sub-category.dto.js';
import { ResponseUtil } from '../common/utils/response.util.js';
import { InjectRepository } from '@nestjs/typeorm';
import { SubCategory } from './entities/sub-category.entity.js';
import { Repository } from 'typeorm';
import { CategoriesService } from '../categories/categories.service.js';

@Injectable()
export class SubCategoriesService {
  constructor(
    @InjectRepository(SubCategory) private readonly subCategoryRepository:Repository<SubCategory>,
    private readonly categoryService:CategoriesService
  ){}

  async create(createSubCategoryDto: CreateSubCategoryDto) {

    const category = (await this.categoryService.findOne(createSubCategoryDto.categoryId)).data?.category;

    await this.checkFoundSubCategory(createSubCategoryDto.name);

    const subCategory = await this.subCategoryRepository.create(
      {
        name:createSubCategoryDto.name,
        category:category
      }
    );
    await this.subCategoryRepository.save(subCategory);

    return ResponseUtil.success(
      "Category Created successfully",
      {
        subCategory
      }
    )
  }

  async findAll() {
    const subCategories= await this.subCategoryRepository.find({relations:{category:true}});
    
    return ResponseUtil.success(
      "All SubCategories",
      {
        subCategories
      }
    )
  }

  async findOne(id: number) {
    const subCategories= await this.subCategoryRepository.findOne({where:{id},relations:{category:true}});
    if(!subCategories) throw new NotFoundException("SubCategory Not Found");  
    return ResponseUtil.success(
      "single SubCategory",
      {
        subCategories
      }
    )
  }

  async update(id: number, updateSubCategoryDto: UpdateSubCategoryDto) {

    const subCategoryOld=(await this.findOne(id,)).data?.subCategories;

    
    if(updateSubCategoryDto.categoryId) {
      const category =(await this.categoryService.findOne(updateSubCategoryDto.categoryId)).data?.category;
      
      subCategoryOld!.category = category! 
     }
    

    
    this.subCategoryRepository.merge(subCategoryOld as SubCategory,{name:updateSubCategoryDto.name});
    const subCategory = await this.subCategoryRepository.save(subCategoryOld as SubCategory);
    return ResponseUtil.success(
      "SubCategory Updated successfully",
      {
        subCategory
      }
    )
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.subCategoryRepository.delete(id);
    return ResponseUtil.success(
      "SubCategory Deleted successfully",
    )
  }

  private async checkFoundSubCategory(name:string){
    const subCategory= await this.subCategoryRepository.findOne({where:{name}});
    if(subCategory) throw new ConflictException("SubCategory aready exist"); 
    return subCategory 
  }
}
