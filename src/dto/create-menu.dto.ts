import { IsNotEmpty, IsNumber, Length } from "class-validator"
import { Dish } from "src/schema/dish.entity"

export class CreateMenuDto {
    @IsNotEmpty()
    name: string
    @IsNumber()
    calo: number
    image: number
    description: string
    category: string
    comment: string
    breakfast: Dish[]

    lunch: Dish[]


    dinner: Dish[];


    type: number



}



