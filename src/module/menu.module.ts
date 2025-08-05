import { Module } from '@nestjs/common';
import { MenuService } from '../service/menu.service';
import { MenuController } from '../controller/menu.controller';
import { Mongoose } from 'mongoose';
import { MenuSchema } from '../schema/menu.entity';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'menu', schema: MenuSchema }])
  ],
  controllers: [MenuController],
  providers: [MenuService],
})
export class MenuModule { }
