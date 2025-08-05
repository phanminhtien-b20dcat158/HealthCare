import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DishService } from '../service/dish.service';
import { CreateDishDto } from '../dto/create-dish.dto';
import { UpdateDishDto } from '../dto/update-dish.dto';
import { Result } from 'src/error';

@Controller('dish')
export class DishController {
  constructor(private readonly dishService: DishService) { }

  @Post()
  async create(@Body() createDishDto: CreateDishDto) {
    try {
      const result = await this.dishService.create(createDishDto);
      Result.SUCCESSFUL.result = [];
      Result.SUCCESSFUL.result.push(createDishDto);
      return Result.SUCCESSFUL;
    } catch (error) {
      if (error.message === "Duplicate") return Result.Duplicate
    }
  }

  @Get()
  async findAll() {
    try {
      const result = await this.dishService.findAll();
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
      const result = await this.dishService.findOne(id);
      console.log(result)
      Result.SUCCESSFUL.result = [];
      Result.SUCCESSFUL.result.push(result);
      return Result.SUCCESSFUL;
    } catch (error) {
      return Result.NOT_FOUND;
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateDishDto: UpdateDishDto) {
    try {
      const result = await this.dishService.update(id, updateDishDto);
      console.log(result)
      Result.SUCCESSFUL.result = [];
      Result.SUCCESSFUL.result.push(result);
      return Result.SUCCESSFUL;
    } catch (error) {
      return Result.NOT_FOUND;
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      const result = await this.dishService.remove(id);
      console.log(result)
      Result.SUCCESSFUL.result = [];
      Result.SUCCESSFUL.result.push(result);
      return Result.SUCCESSFUL;
    } catch (error) {
      return Result.NOT_FOUND;
    }
  }
}
