import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("brands")

export class Brand {
    @PrimaryGeneratedColumn()
    id:number

    @Column({type:"varchar",length:100,nullable:false})
    name:string;

    @Column({type:"varchar",nullable:false})
    image:string;

    @CreateDateColumn()
    createdAt:Date;

    @UpdateDateColumn()
    updatedAt:Date;

    @DeleteDateColumn()
    deletedAt:Date;
}
