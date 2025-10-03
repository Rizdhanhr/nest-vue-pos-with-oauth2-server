import { Catch, HttpException } from '@nestjs/common';

@Catch(HttpException)
export class HttpExceptionFilter {
  catch(exception, host) {
    const isProduction = process.env.NODE_ENV === 'production';
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    const status = exception.getStatus();
    const error = exception.getResponse();
    const stack = exception.stack;
    const responseBody: any = {
      success: false,
      statusCode: status,
      message: error?.message || 'Internal Server Error',
    };

    if (!isProduction) {
      responseBody.error = error?.error || null;
      responseBody.stack = stack;
      responseBody.path = request.url;
    }

    response.status(status).json(responseBody);
  }
}
