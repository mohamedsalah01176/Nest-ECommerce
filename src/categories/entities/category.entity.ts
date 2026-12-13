import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type {  Relation } from "typeorm";

import { SubCategory } from "../../sub-categories/entities/sub-category.entity.js";


@Entity("categories")

export class Category {

    @PrimaryGeneratedColumn()
    id:number;

    @Column({type:"varchar",nullable:false,length:20})
    name:string;

    @Column({type:"varchar",nullable:false})
    image:string

    @OneToMany(() => SubCategory, (subcategory) => subcategory.category)
    subcategories:Relation<SubCategory[]>


    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    // Optional: Soft delete
    @DeleteDateColumn()
    deletedAt: Date | null;
}
