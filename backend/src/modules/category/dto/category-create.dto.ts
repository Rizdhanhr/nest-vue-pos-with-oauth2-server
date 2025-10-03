import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export default class CreateCategoryDto {
  @IsNotEmpty({ message: 'Name is required' })
  @IsString({ message: 'Name must be a string' })
  @MaxLength(255, { message: 'Name must be at most 255 characters' })
  name: string;
}
