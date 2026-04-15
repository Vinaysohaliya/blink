import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { GqlArgumentsHost } from '@nestjs/graphql';
import { GraphQLError } from 'graphql';
import { HttpException } from '@nestjs/common';

@Catch()
export class GqlExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GqlExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const gqlHost = GqlArgumentsHost.create(host);
    const contextType = gqlHost.getType<string>();

    if (contextType === 'graphql') {
      const status =
        exception instanceof HttpException
          ? exception.getStatus()
          : HttpStatus.INTERNAL_SERVER_ERROR;

      const message =
        exception instanceof HttpException
          ? (exception.getResponse() as { message?: string | string[] })?.message ?? (exception as Error).message
          : exception instanceof Error
            ? exception.message
            : 'Internal server error';

      if (status >= 500) {
        this.logger.error(exception instanceof Error ? exception.stack : String(exception));
      }

      throw new GraphQLError(Array.isArray(message) ? message.join(', ') : message, {
        extensions: {
          code: this.getErrorCode(status),
          statusCode: status,
        },
      });
    }

    throw exception;
  }

  private getErrorCode(status: number): string {
    const codes: Record<number, string> = {
      400: 'BAD_REQUEST',
      401: 'UNAUTHORIZED',
      403: 'FORBIDDEN',
      404: 'NOT_FOUND',
      409: 'CONFLICT',
      429: 'TOO_MANY_REQUESTS',
    };
    return codes[status] ?? 'INTERNAL_SERVER_ERROR';
  }
}
