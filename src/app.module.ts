import { Module, } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { MenuModule } from './module/menu.module';
import { FoodModule } from './module/food.module';
import { DishModule } from './module/dish.module';



@Module({
  imports: [
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/carefood_db'),
    AuthModule,
    FoodModule,
    MenuModule,
    DishModule
  ],
  providers: [],
})
export class AppModule {

}
