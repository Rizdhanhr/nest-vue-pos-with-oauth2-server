import { Injectable, NotFoundException } from '@nestjs/common';
import CreateCategoryDto from './dto/category-create.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Category } from './entity/category.entity';
import EditCategoryDto from './dto/category-edit.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async findAll(): Promise<Category[]> {
    const data = await this.categoryRepository.find();
    return data;
  }

  async create(body: CreateCategoryDto) {
    const data = await this.categoryRepository.create({
      name: body.name,
    });
    await this.categoryRepository.save(data);
    return data;
  }

  async findOne(id: number) {
    const data = await this.categoryRepository.findOne({ where: { id: id } });
    if (!data) {
      throw new NotFoundException('Category Not Found');
    }

    return data;
  }

  async update(id: number, body: EditCategoryDto) {
    const data = await this.categoryRepository.findOne({ where: { id: id } });

    if (!data) {
      throw new NotFoundException('Category not found');
    }

    return this.categoryRepository.save({
      ...data,
      name: body.name,
    });
  }

  async remove(id: number) {
    const data = await this.categoryRepository.findOne({ where: { id: id } });

    if (!data) {
      throw new NotFoundException('Category not found');
    }

    return this.categoryRepository.remove(data);
  }
}
