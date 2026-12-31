import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity("taxes")
export class Taxes {

    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        type:"varchar",
        length:50,
        unique:true
    })
    name:string;

    @Column({
        type:"decimal",
        precision:5,
        scale:2,
        default:0
    })
    rate:number;

    @Column({type: "boolean",default: true })
    isActive:boolean;

    @CreateDateColumn()
    createAt:Date;

    @UpdateDateColumn()
    updateAt:Date;

    @DeleteDateColumn()
    deleteAt:Date
}
