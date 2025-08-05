import { IsNotEmpty, IsPhoneNumber } from "class-validator";

export class LoginDto {

    @IsPhoneNumber()
    phone: string;

    @IsNotEmpty()
    password: string;
}