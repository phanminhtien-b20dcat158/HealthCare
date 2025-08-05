import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { User } from "src/schema/user.schema";
import { RegisterDto } from "src/dto/register.dto";

@Injectable()
export class AuthService {
    constructor(@InjectModel('User') private readonly userModel: Model<User>) { }

    async Register(dto: RegisterDto) {
        try {
            const check = await this.userModel.findOne({ phone: dto.phone });
            if (check) {
                throw new Error("Phone already exists");
            }
            dto.password = await bcrypt.hash(dto.password, 10);
            const newUser = await this.userModel.create(dto);
            return {
                message: "User created successfully",
            };
        }
        catch (error) {
            console.log(error);

        }

    }
    async Login(phone: string, pass: string) {
        try {
            const user = await this.userModel.findOne({ phone: phone });
            if (!user) {
                return {
                    message: "Phone Or Password Incorrect",
                }
            }

            const check = await bcrypt.compare(pass, user.password);
            if (!check) {
                return {
                    message: "Phone Or Password Incorrect",
                }
            }
            return {
                message: "Login successful",
            };
        }
        catch (error) {
            console.log(error);
        }
    }

    async logOut(id: string) {
        return {
            message: "logout successfully",
        }
    }
}