import { Column, CreateDateColumn, DeleteDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Category } from "../../categories/entities/category.entity.js";
import type {  Relation } from "typeorm";


@Entity("sub-categories")

export class SubCategory {

    @PrimaryGeneratedColumn()
    id:number;

    @Column({type:"varchar",nullable:false,length:20})
    name:string;


    @ManyToOne(() => Category, (category) => category.subcategories,{
        onDelete:"CASCADE"
    })
    category:Relation<Category>


    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    // Optional: Soft delete
    @DeleteDateColumn()
    deletedAt: Date | null;
}
