import { Body, Controller, Delete, HttpCode, Param, Put } from '@nestjs/common';
import { Get, Post } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Controller('api/category')
export class CategoryController {
  constructor(private readonly dataSource: DataSource) {}

  @Get()
  async findAll(): Promise<any> {
    const category = await this.dataSource.query(
      'SELECT * FROM category ORDER BY created_at DESC',
    );
    return {
      success: true,
      message: 'Data Fetched',
      data: category,
    };
  }

  @Post()
  @HttpCode(201)
  create(@Body() body: any) {
    const { name } = body;
    return {
      success: true,
      message: 'Data Created',
      data: { id: 3, name: name },
    };
  }

  @Get(':id')
  @HttpCode(200)
  findOne(@Param('id') id: number) {
    return {
      success: true,
      message: 'Data Fetched',
      data: { id: id, name: 'Beverages' },
    };
  }

  @Put(':id')
  @HttpCode(200)
  update(@Param('id') id: number, @Body() body: any) {
    const { name } = body;
    return {
      success: true,
      message: 'Data Updated',
      data: { id: id, name: name },
    };
  }

  @Delete(':id')
  @HttpCode(200)
  remove(@Param('id') id: number) {
    return {
      success: true,
      message: 'Data Removed',
    };
  }
}
