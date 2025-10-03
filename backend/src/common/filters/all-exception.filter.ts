import {
  Catch,
  ExceptionFilter,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch() // kosong = nangkep SEMUA error
export class AllExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const isProduction = process.env.NODE_ENV === 'production';
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    const status = 500;
    const message: string | any = 'Internal server error';
    const stack = (exception as any).stack;
    const error = (exception as any).name;
    const responseBody: any = {
      success: false,
      statusCode: status,
      message: message,
    };

    if (!isProduction) {
      responseBody.error = error || null;
      responseBody.stack = stack;
      responseBody.path = request.url;
    }

    response.status(status).json(responseBody);
  }
}
