import { Controller, Get, Post, Body, Param, Inject, Query, Patch, ParseUUIDPipe, UseGuards, } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto.js';
import { NATS_SERVICE } from '../config/service.js';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { OrderPaginationDto } from './dto/order-pagination.js';
import { catchError } from 'rxjs';
import { StatusDto } from './dto/status.dto.js';
import { AuthGuard } from '../auth/guards/auth.guard.js';
import { User } from '../auth/decorators/user.decorator.js';
import type { CurrentUser } from '../auth/interfaces/current-user.interface.js';
import { PaginationDTO } from '../common/index.js';

@Controller('orders')
export class OrdersController {
  constructor(@Inject(NATS_SERVICE) private readonly client: ClientProxy) { }

  @UseGuards(AuthGuard)
  @Post()
  create(@Body() createOrderDto: CreateOrderDto, @User() user: CurrentUser) {
    return this.client.send('createOrder', { ...createOrderDto, customerId: user.id }).pipe(
      catchError((error) => { throw new RpcException(error); }),
    );
  }

  @Get()
  findAll(@Query() OrderPaginationDto: OrderPaginationDto) {
    return this.client.send('findAllOrders', OrderPaginationDto);
  }

  @Get('id/:id')
  findOne(@Param('id') id: string) {
    return this.client.send('findOneOrder', { id }).pipe(
      catchError((err) => {
        throw new RpcException(err);
      }),
    );

  }
  @Get(':status')
  findAllByStatus(@Param() statusDto: StatusDto, @Query() paginationDTO: PaginationDTO) {
    return this.client.send('findAllOrders', { ...paginationDTO, status: statusDto.status }).pipe(
      catchError((err) => {
        throw new RpcException(err);
      }),
    );

  }

  @Patch(':id')
  changeStatus(@Param('id', ParseUUIDPipe) id: string, @Body() status: StatusDto,) {
    return this.client.send('changeOrderStatus', { id: id, status: status.status }).pipe(
      catchError((err) => {
        throw new RpcException(err);
      }),
    );
  }


}
