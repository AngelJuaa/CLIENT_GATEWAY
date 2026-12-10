import { Body, Controller, Inject, Post, ServiceUnavailableException } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { ForgotPasswordDto, RegisterDto } from "./mail.dto.js";
import { randomInt } from "crypto";
import { firstValueFrom } from "rxjs";


@Controller('mail')
export class MailController{
    constructor(@Inject('NATS_SERVICE') private readonly client: ClientProxy){}

    @Post('register')
    register(@Body() dto: RegisterDto){

    this.client.emit('mail.welcome', {to: dto.email, name: dto.name});
    return {message:'usuario registrado'};
    }

    @Post('forgot-password')
    async forgotPassword(@Body() dto: ForgotPasswordDto){
       const code = randomInt(100000, 1000000).toString();
        try {
            await firstValueFrom(this.client.send('mail.reset_code', {to:dto.email, code}),);
        } catch {
            throw new ServiceUnavailableException('No se pudo enviar el correo');
        }
        return {message:'si el correo existe, se envió un codigo'};
    }

}