import { IsNotEmpty, IsString } from "class-validator";

export class LoginUserDto {
    @IsString()
    @IsNotEmpty({ message: "Email is required."})
    email: string;

    @IsNotEmpty({ message: "Password is required."})
    password: string;
}