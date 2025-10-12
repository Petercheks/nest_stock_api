import { Expose, Type } from 'class-transformer';
import { CategoryResponseDto } from 'src/categories/dto/response-category.dto';

export class ProductResponseDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  description: string;

  @Expose()
  @Type(() => CategoryResponseDto)
  category: CategoryResponseDto;

  constructor(partial: any) {
    Object.assign(this, {
      id: partial.products.id,
      name: partial.products.name,
      description: partial.products.description,
      category: {
        id: partial.categories.id,
        name: partial.categories.name,
        slug_name: partial.categories.slug_name,
      },
    });
  }
}
