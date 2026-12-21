import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../users/entities/user.entity.js';
import { Model } from 'mongoose';
import { RegisterUserDto } from './dto/register-user.dto.js';
import bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name)
        private readonly userModel: Model<UserDocument>
    ){}

    async register(registerDto: RegisterUserDto){

        const existingUser = await this.userModel.findOne({
            email: registerDto.email
        });
        if(existingUser){
            throw new ConflictException("Email Already Exists!");
        }

        const passwordHash = await bcrypt.hash(
            registerDto.password,
            10
        );

        const user = new this.userModel({
            ...registerDto,
            password: passwordHash
        });

        await user.save();

        return {
            message: "User Register Sucessfully.",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phoneNumber: user.phoneNumber,
                role: user.role,
                isActive: user.isActive,
                isVerified: user.isVerified
            }
        }
    }
}
