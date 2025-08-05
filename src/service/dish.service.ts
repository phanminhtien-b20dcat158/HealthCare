import { Injectable } from '@nestjs/common';
import { CreateDishDto } from '../dto/create-dish.dto';
import { UpdateDishDto } from '../dto/update-dish.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Dish } from '../schema/dish.entity';
import { Model } from 'mongoose';

@Injectable()
export class DishService {
  constructor(@InjectModel('dish') private readonly dishModel: Model<Dish>) { }

  async create(createDishDto: CreateDishDto) {
    const dish = await this.dishModel.findOne({ name: createDishDto.name });

    if (dish) {
      throw new Error("Duplicate");
    }
    else return await this.dishModel.create(createDishDto);
  }

  async findAll(): Promise<Dish[]> {
    return this.dishModel.find();
  }

  async findOne(id: string): Promise<Dish> {
    const dish = this.dishModel.findById(id).exec();
    if (!dish) {
      throw new Error("Not found")

    }
    return dish
  }

  async update(id: string, updateDishDto: UpdateDishDto) {
    const dish = this.dishModel.findById(id).exec();
    if (!dish) {
      throw new Error("Not found")

    }
    return this.dishModel.findByIdAndUpdate(id, updateDishDto)
  }

  remove(id: string) {
    const dish = this.dishModel.findById(id).exec();
    if (!dish) {
      throw new Error("Not found")

    }
    return this.dishModel.findByIdAndDelete(id);
  }
}
