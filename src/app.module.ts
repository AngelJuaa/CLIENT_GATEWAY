import { Module } from "@nestjs/common";
import { ProductsModule } from "./products/products.module.js";
import { OrdersModule } from './orders/orders.module.js';
import { NatsModule } from './transports/nats.module.js';
import { AuthModule } from './auth/auth.module.js';
import { MailController } from "./mails/mail.controller.js";

// Modulo raiz: agrupa los modulos funcionales que componen el gateway.
@Module({
  // El gateway expone actualmente la funcionalidad relacionada con productos.
  imports: [ProductsModule, OrdersModule, NatsModule, AuthModule],
  // Los controladores y proveedores pertenecen a sus modulos funcionales.
  controllers: [MailController],
  providers: [],
})
export class AppModule {}
