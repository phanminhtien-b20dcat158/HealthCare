import { Module } from '@nestjs/common';
import { DishService } from '../service/dish.service';
import { DishController } from '../controller/dish.controller';
import { FoodSchema } from 'src/schema/food.entity';
import { DishSchema } from '../schema/dish.entity';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'dish', schema: DishSchema }]),
  ],
  controllers: [DishController],
  providers: [DishService],
})
export class DishModule { }
