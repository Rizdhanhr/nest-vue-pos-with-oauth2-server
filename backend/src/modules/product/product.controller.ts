import { Controller, Get, HttpCode } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('api/product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  @HttpCode(200)
  findAll() {
    return {
      success: true,
      message: 'Products fetched successfully',
      data: [],
    };
  }
}
