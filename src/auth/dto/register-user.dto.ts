import { IsEmail, IsNotEmpty, IsString, Matches, MinLength } from 'class-validator';

export class RegisterUserDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is Required' })
  name: string;

  @IsEmail()
  @IsNotEmpty({ message: 'Email is Required'})
  email: string;

  @IsString()
  @MinLength(8,{message: 'Password must be at least 8 characters'})
  password: string;

  @IsString()
  @IsNotEmpty({ message: 'Phone Number is Required' })
  @Matches(/^\+?[1-9]\d{7,14}$/,{
    message: 'Invalid phone Number'
  })
  phoneNumber: string;
}
