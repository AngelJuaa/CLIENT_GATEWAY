import { Controller, Get, Post, Body, Patch, Param, Delete, Inject, UseGuards } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto.js';
import { UpdateAuthDto } from './dto/update-auth.dto.js';
import { NATS_SERVICE } from '../config/service.js';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { RegisterUserDto } from './dto/register.dto.js';
import { catchError, tap } from 'rxjs';
import { error } from 'console';
import { LoginUserDto } from './dto/login.dto.js';
import { AuthGuard } from './guards/auth.guard.js';
import type { CurrentUser } from './interfaces/current-user.interface.js';
import { User } from './decorators/user.decorator.js';
import { Token } from './decorators/token.decorator.js';


@Controller('auth')
export class AuthController {
  constructor(@Inject(NATS_SERVICE) private readonly client: ClientProxy) {}

  @Post('register')
  registerUser(@Body() registerUserDto: RegisterUserDto) {
    return this.client.send('auth.register.user', registerUserDto).pipe(
      tap(() => this.client.emit('mail.welcome', { to: registerUserDto.email, name: registerUserDto.name })),
      catchError((error)=>{
        throw new RpcException(error);
      })
    );
  }

  @Post('login')
  loginUser(@Body() loginUserDto: LoginUserDto) {
    return this.client.send('auth.login.user',loginUserDto).pipe(
      catchError((error)=>{
        throw new RpcException(error);
      })
    );
  }


  @UseGuards(AuthGuard)
  @Get('verify')
  verifyToken(@User()user: CurrentUser, @Token()token:string) {
    return {user, token};
  }
}
