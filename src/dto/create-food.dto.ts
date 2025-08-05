import { IsNotEmpty, IsNumber } from "class-validator"
import { Food } from "../schema/food.entity"

export class CreateFoodDto {
    @IsNotEmpty()
    name: string
    @IsNumber()
    calo: number
    image: number
    description: string
    category: string
    comment: string
    protein: number
    fat: number

    carbohydrate: number

    vitamin: number

}
