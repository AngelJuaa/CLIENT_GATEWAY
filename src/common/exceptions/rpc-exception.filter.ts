import { Catch, ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class RpcCustomExceptionFilter implements ExceptionFilter {
  catch(exception: RpcException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    const rpcError = exception.getError();

    // Imprime el error real en consola para depurarlo
    console.error('RPC Error recibido en Gateway:', rpcError);

    if (
      typeof rpcError === 'object' &&
      rpcError !== null &&
      'status' in rpcError &&
      'message' in rpcError
    ) {
      const status = typeof rpcError.status === 'number' ? rpcError.status : 400;
      return response.status(status).json(rpcError);
    }

    response.status(400).json({
      status: 400,
      message: typeof rpcError === 'string' ? rpcError : 'Internal server error',
    });
  }
}