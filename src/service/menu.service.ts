import { Injectable } from '@nestjs/common';
import { CreateMenuDto } from '../dto/create-menu.dto';
import { UpdateMenuDto } from '../dto/update-menu.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Menu } from '../schema/menu.entity';
import { Model } from 'mongoose';

@Injectable()
export class MenuService {
  constructor(@InjectModel('menu') private readonly MenuModel: Model<Menu>) { }

  async create(createMenuDto: CreateMenuDto) {
    const Menu = await this.MenuModel.findOne({ name: createMenuDto.name });

    if (Menu) {
      throw new Error("Duplicate");
    }
    else return await this.MenuModel.create(createMenuDto);
  }

  findAll() {
    return this.MenuModel.find();
  }

  findOne(id: string) {
    const Menu = this.MenuModel.findById(id).exec();
    if (!Menu) {
      throw new Error("Not found")

    }
    return Menu
  }

  update(id: string, updateMenuDto: UpdateMenuDto) {
    const Menu = this.MenuModel.findById(id).exec();
    if (!Menu) {
      throw new Error("Not found")

    }
    return this.MenuModel.findByIdAndUpdate(id, updateMenuDto)
  }

  remove(id: string) {
    const Menu = this.MenuModel.findById(id).exec();
    if (!Menu) {
      throw new Error("Not found")

    }
    return this.MenuModel.findByIdAndDelete(id);
  }
}
