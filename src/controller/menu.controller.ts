import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MenuService } from '../service/menu.service';
import { CreateMenuDto } from '../dto/create-menu.dto';
import { UpdateMenuDto } from '../dto/update-menu.dto';
import { Result } from 'src/error';

@Controller('menu')
export class MenuController {
  constructor(private readonly menuService: MenuService) { }

  @Post()
  async create(@Body() createMenuDto: CreateMenuDto) {
    try {
      const result = await this.menuService.create(createMenuDto);
      Result.SUCCESSFUL.result = [];
      Result.SUCCESSFUL.result.push(createMenuDto);
      return Result.SUCCESSFUL;
    } catch (error) {
      if (error.message === "Duplicate") return Result.Duplicate
    }
  }

  @Get()
  async findAll() {
    try {
      const result = await this.menuService.findAll();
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
      const result = await this.menuService.findOne(id);
      console.log(result)
      Result.SUCCESSFUL.result = [];
      Result.SUCCESSFUL.result.push(result);
      return Result.SUCCESSFUL;
    } catch (error) {
      return Result.NOT_FOUND;
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateMenuDto: UpdateMenuDto) {
    try {
      const result = await this.menuService.update(id, updateMenuDto);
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
      const result = await this.menuService.remove(id);
      console.log(result)
      Result.SUCCESSFUL.result = [];
      Result.SUCCESSFUL.result.push(result);
      return Result.SUCCESSFUL;
    } catch (error) {
      return Result.NOT_FOUND;
    }
  }
}
