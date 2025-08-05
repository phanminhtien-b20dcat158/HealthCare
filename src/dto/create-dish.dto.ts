import { IsNotEmpty, IsNumber } from "class-validator"
import { food_dish } from "src/schema/food_dish"


export class CreateDishDto {
    @IsNotEmpty()
    name: string
    @IsNumber()
    calo: number
    image: number
    description: string
    category: string
    comment: string
    foods: food_dish[]
}
