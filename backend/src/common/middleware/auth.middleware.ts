import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const auth = parseInt(req.query.id as string) === 1 ? true : false;
    if (!auth) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized',
      });
    }
    next();
  }
}
