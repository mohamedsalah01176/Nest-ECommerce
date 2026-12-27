import { Module } from "@nestjs/common";
import { AwsService } from "./aws.service.js";
import { AwsController } from "./aws.controller.js";


@Module({
    providers:[AwsService],
    controllers: [AwsController],
    exports:[AwsService]
})

export class AwsModule {}