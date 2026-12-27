import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { DiscountType } from "../../enums/discount.enum.js";

@Entity("coupons")
export class Coupon {

    @PrimaryGeneratedColumn()
    id:number;

    @Column({type:"varchar",length:50,unique:true})
    code:string
    
    @Column({type:"enum",enum:DiscountType,default:DiscountType.PERCENTAGE})
    discountType:DiscountType;
    
    @Column({ type: "decimal", precision: 10, scale: 2 })
    discountValue: number;

    @Column({type:"timestamp"})
    expiresAt:Date;

    @Column({type:"int",default:100})
    usageLimit:number;

    @Column({type:"int",default:0})
    usegCount:number;

    @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
    minimumOrderAmount:number;

    @Column({ type: "decimal", precision: 10, scale: 2, nullable:true})
    maximumDiscountAmount:number | null;

    @Column({ type: "boolean",default:true})
    isActive:boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn()
    deletedAt: Date;


}
