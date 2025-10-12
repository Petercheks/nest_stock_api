import { Inject, Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from './schemas/schema';
import { eq, isNull } from 'drizzle-orm';

@Injectable()
export class ProductsService {
  constructor(
    @Inject('DATABASE_CONNECTION')
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  async create(createProductDto: CreateProductDto) {
    const { category_id, user_id, name, description } = createProductDto;

    const [product] = await this.db
      .insert(schema.products)
      .values({ category_id, name, description })
      .returning();

    await this.db
      .insert(schema.usersProducts)
      .values({ user_id, product_id: product.id, status: 'available' });

    return product;
  }

  async findAll() {
    return await this.db
      .select()
      .from(schema.products)
      .leftJoin(
        schema.categories,
        eq(schema.products.category_id, schema.categories.id),
      )
      .where(isNull(schema.products.deleted_at));
  }

  findOne(id: string) {
    return `This action returns a #${id} product`;
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: string) {
    return `This action removes a #${id} product`;
  }
}
