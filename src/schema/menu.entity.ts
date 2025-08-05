import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Dish } from 'src/schema/dish.entity';





export type MenuDocument = HydratedDocument<Menu>;
@Schema()

export class Menu {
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
    breakfast: Dish[]

    @Prop()
    lunch: Dish[]

    @Prop()
    dinner: Dish[];

    @Prop()
    type: number

}
export const MenuSchema = SchemaFactory.createForClass(Menu)