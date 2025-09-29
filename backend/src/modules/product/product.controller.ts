import {
  Controller,
  Get,
  HttpCode,
  Injectable,
  Logger,
  Param,
  Req,
} from '@nestjs/common';
import { Request } from 'express';

@Controller('api/product')
export class ProductController {
  @Get(':id')
  findAll(@Req() req: Request, @Param() params: { id: number }) {
    return {
      success: true,
      message: 'Data Fetched',
      data: [
        { id: 1, name: 'Coffee' },
        { id: 2, name: 'Americano' },
      ],
    };
  }
}
