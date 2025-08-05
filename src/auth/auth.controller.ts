import { Body, Controller, HttpException, Post, Req } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDto } from "src/dto/login.dto";
import { RegisterDto } from "src/dto/register.dto";


@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('/login')
    async signIn(@Body() user: LoginDto) {
        console.log("Login");
        try {
            return await this.authService.Login(user.phone, user.password);
        }
        catch (error) {
            throw new HttpException('Login failed', error);
        }
    }

    @Post('/register')
    async create(@Body() user: RegisterDto) {
        try {
            return this.authService.Register(user)
        }
        catch (error) {
            throw new error;
        }
    }

    @Post('/logout')
    async logout(@Req() req) {
        try {
            const user = req.user.sub;
            return await this.authService.logOut(user);
        } catch (error) {
            throw new HttpException("Could not logout", error);
        }
    }

}   