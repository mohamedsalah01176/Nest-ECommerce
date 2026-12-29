import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, Relation, UpdateDateColumn } from "typeorm";

@Entity("suppliers")
export class Supplier {

    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        type:"varchar",
        length:20,
        nullable:false,
        unique:true
    })
    name:string;

    @Column({
        type:"varchar",
        nullable:false
    })
    image:string;

    @Column({
        type:"varchar",
        nullable:false
    })
    url:string

    // @OneToMany(()=>Product,(product)=>product.Supplier)
    // products:Relation<Product>


    @CreateDateColumn()
    createdAt:Date;

    @UpdateDateColumn()
    updatedAt:Date;

    @DeleteDateColumn()
    deletedAt:Date;
}
