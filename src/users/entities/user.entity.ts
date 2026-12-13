import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { RoleSystem } from "../../enums/role.enum.js";
import { GenderSystem } from "../../enums/user-gender.enum.js";
import { Exclude } from "class-transformer";


@Entity("users")

export class User {

    @PrimaryGeneratedColumn()
    id:number;

    @Column({type:"varchar",length: "30" ,nullable:false })
    name:string

    @Column({type:"varchar",length: 255,unique:true,nullable:false})
    email:string;

    @Column({ type: 'varchar', length: 255, nullable: false })
    @Exclude()
    password: string;

    @Column({type:"enum",enum:RoleSystem,nullable:false ,default:RoleSystem.USER})
    role:RoleSystem;

    @Column({ type: 'varchar', nullable: true })
    avatar: string;

    @Column({ type: 'int', nullable: true  })
    age:number;

    @Column({ type: 'varchar', nullable: false , length:20})
    @Exclude()
    phone:string;
    
    @Column({ type: 'varchar', nullable: true , length:"255"})
    address:string;

    @Column({ type: 'boolean', nullable: true  , default:false})
    active:boolean;

    @Column({ type: 'varchar', nullable: true , length:6 })
    verificationCode:string;

    @Column({ default: false, })
    isResetPasswordVerified: boolean;

    @Column({
    type: 'timestamp',
    nullable: true,
    })
    resetPasswordCodeExpiresAt: Date | null;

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
