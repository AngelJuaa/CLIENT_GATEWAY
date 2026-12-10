import { Module } from '@nestjs/common';
import { CategorysController } from './categorys.controller.js';


import { NatsModule } from '../transports/nats.module.js';

// Modulo que conecta las rutas HTTP de productos con su microservicio TCP.
@Module({
  // Registra un cliente NestJS con la direccion tomada de la configuracion.
  imports:[ NatsModule],
  // Las rutas HTTP de productos se implementan en este controlador.
  controllers: [CategorysController],
  // El cliente se proporciona mediante ClientsModule y no requiere proveedores propios.
  providers: [],
})
export class CategorysModule {}
