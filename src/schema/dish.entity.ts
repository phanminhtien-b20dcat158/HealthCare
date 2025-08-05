import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { food_dish } from 'src/schema/food_dish';




export type DishDocument = HydratedDocument<Dish>;
@Schema()

export class Dish {
    @Prop()
    name: string

    @Prop()
    calo: number

    @Prop()
    image: number

    @Prop()
    description: string

    @Prop()
    category: string

    @Prop()
    comment: string

    @Prop()
    foods?: Array<food_dish>

}
export const DishSchema = SchemaFactory.createForClass(Dish)