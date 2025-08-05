import { IsEmail, IsNotEmpty, IsPhoneNumber } from "class-validator";

export class RegisterDto {
    name: string;

    @IsEmail()
    email: string;

    phone: string;

    @IsNotEmpty()
    password: string;
}