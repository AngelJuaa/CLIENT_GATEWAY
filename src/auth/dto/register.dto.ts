import {IsEmail, IsString, IsStrongPassword, IsOptional, IsNumber, Min, Max } from 'class-validator'
export class RegisterUserDto{
    @IsString()
    name!: string;

    @IsString()
    @IsEmail()
    email!:string;

    @IsString()
    @IsStrongPassword()
    password!:string;

    @IsOptional()
    @IsNumber({ maxDecimalPlaces: 1 })
    @Min(8)
    @Max(40)
    preferredSizeMx?: number;
}