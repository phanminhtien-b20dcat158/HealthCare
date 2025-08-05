import { IsNotEmpty, Length } from "class-validator"

export class CreateUserDto {
    @IsNotEmpty()
    username: String

    @Length(5, 15)
    @IsNotEmpty()
    password: String


    name: String


    address: String

    @Length(10, 10)
    phone: String


    chat_id: String

}

