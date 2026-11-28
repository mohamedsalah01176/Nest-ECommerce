import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { RoleSystem } from "../enums/user-role.enum.js";
import { GenderSystem } from "../enums/user-gender.enum.js";

@Entity("users")

export class User {

    @PrimaryGeneratedColumn()
    id:number;

    @Column({type:"varchar",length: "30" ,nullable:false })
    name:string

    @Column({type:"varchar",unique:true,nullable:false})
    email:string;

    @Column({type:"varchar",length: "30" ,nullable:false })
    password:string;

    @Column({type:"enum",enum:RoleSystem,nullable:false ,default:RoleSystem.USER})
    roles:string;

    @Column({ type: 'varchar', nullable: true })
    avatar: string;

    @Column({ type: 'int', nullable: false  })
    age:number;

    @Column({ type: 'varchar', nullable: false , length:20,unique:true})
    phone:string;
    
    @Column({ type: 'varchar', nullable: true , length:"255"})
    address:string;

    @Column({ type: 'boolean', nullable: true  , default:false})
    active:boolean;

    @Column({ type: 'varchar', nullable: true , length:6 })
    verificationCode:string;

    @Column({ type: 'enum', nullable: false ,enum:GenderSystem })
    gender:string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    // Optional: Soft delete
    @DeleteDateColumn()
    deletedAt: Date | null;
}
