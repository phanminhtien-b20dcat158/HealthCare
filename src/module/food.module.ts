import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { FoodController } from "../controller/food.controller";
import { FoodService } from "../service/food.service";
import { FoodSchema } from "../schema/food.entity";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'food', schema: FoodSchema }]),
  ],
  controllers: [FoodController],
  providers: [FoodService],
})
export class FoodModule { }
