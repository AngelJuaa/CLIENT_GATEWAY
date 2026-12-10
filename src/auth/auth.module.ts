import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { NatsModule } from '../transports/nats.module.js';

@Module({
  imports:[NatsModule],
  controllers: [AuthController],
  providers: [],
})
export class AuthModule {}
