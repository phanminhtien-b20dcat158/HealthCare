import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus } from '@nestjs/common';
import { FoodService } from '../service/food.service';
import { CreateFoodDto } from '../dto/create-food.dto';
import { UpdateFoodDto } from '../dto/update-food.dto';
import { Response } from 'express';
import { Result } from 'src/error';


@Controller('food')
export class FoodController {
  constructor(private readonly foodService: FoodService) { }


  @Post()
  async create(@Body() createFoodDto: CreateFoodDto) {
    try {
      const result = await this.foodService.create(createFoodDto);
      Result.SUCCESSFUL.result = [];
      Result.SUCCESSFUL.result.push(createFoodDto);
      return Result.SUCCESSFUL;
    } catch (error) {
      if (error.message === "Duplicate") return Result.Duplicate
    }
  }

  @Get()
  async findAll() {
    try {
      const result = await this.foodService.findAll();
      Result.SUCCESSFUL.result = [];
      Result.SUCCESSFUL.result.push(result);
      return Result.SUCCESSFUL;
    } catch (error) {
      return Result.NOT_FOUND;
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const result = await this.foodService.findOne(id);
      console.log(result)
      Result.SUCCESSFUL.result = [];
      Result.SUCCESSFUL.result.push(result);
      return Result.SUCCESSFUL;
    } catch (error) {
      return Result.NOT_FOUND;
    }
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFoodDto: UpdateFoodDto) {
    return this.foodService.update(id, updateFoodDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.foodService.remove(id);
  }
}
