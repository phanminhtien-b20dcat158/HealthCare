import { PartialType } from '@nestjs/mapped-types';
import { CreateFoodDto } from './create-food.dto';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class UpdateFoodDto extends PartialType(CreateFoodDto) {
    @IsNotEmpty()
    name: string

    @IsNumber()
    calo: number
    image: number

    description: string

    category: string

    comment: string
}
