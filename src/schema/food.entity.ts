import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';


export type FoodDocument = HydratedDocument<Food>;
@Schema()
export class Food {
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
    protein: number

    @Prop()
    fat: number

    @Prop()
    carbohydrate: number

    @Prop()
    vitamin: number

}
export const FoodSchema = SchemaFactory.createForClass(Food)