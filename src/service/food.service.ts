import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFoodDto } from '../dto/create-food.dto';
import { UpdateFoodDto } from '../dto/update-food.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Food } from '../schema/food.entity';
import { Model } from 'mongoose';



@Injectable()
export class FoodService {
  constructor(@InjectModel('food') private readonly foodModel: Model<Food>) { }


  async create(createFoodDto: CreateFoodDto) {

    const food = await this.foodModel.findOne({ name: createFoodDto.name });

    if (food) {
      throw new Error("Duplicate");
    }
    else return await this.foodModel.create(createFoodDto);

  }
  findAll() {
    return this.foodModel.find();
  }

  async findOne(id: string) {

    const a = await this.foodModel.findById(id);
    if (!a) {
      throw new Error("Not Found")
    }
    return a


  }

  update(id: string, updateFoodDto: UpdateFoodDto) {
    return this.foodModel.findByIdAndUpdate(id, updateFoodDto);;
  }

  remove(id: string) {
    return this.foodModel.findByIdAndDelete;
  }
}
