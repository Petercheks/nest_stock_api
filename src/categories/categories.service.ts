import { HttpException, Inject, Injectable } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import * as schema from './schemas/schema';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { and, eq, is, isNull, sql } from 'drizzle-orm';

@Injectable()
export class CategoriesService {
  constructor(
    @Inject('DATABASE_CONNECTION')
    private readonly db: NodePgDatabase<typeof schema>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto) {
    const { name } = createCategoryDto;
    const slug_name = this.stringToSlug(name);

    const [category] = await this.db
      .insert(schema.categories)
      .values({ name, slug_name })
      .returning();

    return category;
  }

  async findAll() {
    return await this.db
      .select()
      .from(schema.categories)
      .where(isNull(schema.categories.deleted_at));
  }

  async findOne(id: string) {
    const category = await this.db
      .select()
      .from(schema.categories)
      .where(
        and(eq(schema.categories.id, id), isNull(schema.categories.deleted_at)),
      )
      .limit(1)
      .then((res) => res[0]);

    if (!category) {
      throw new HttpException('Category not found', 404);
    }

    return category;
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.findOne(id);

    const slug_name = this.stringToSlug(
      updateCategoryDto.name || category.name,
    );

    const categoryUpdated = this.db
      .update(schema.categories)
      .set({
        ...updateCategoryDto,
        slug_name,
        updated_at: sql`NOW()`,
      })
      .where(eq(schema.categories.id, category.id))
      .returning();

    return categoryUpdated;
  }

  async remove(id: string) {
    const category = await this.findOne(id);

    await this.db
      .delete(schema.categories)
      .where(eq(schema.categories.id, category.id));

    return { message: 'Category deleted successfully' };
  }

  stringToSlug = (str: string): string => {
    const normalized = str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    return normalized
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, '-')
      .replace(/--+/g, '-')
      .replace(/^-|-$/g, '');
  };
}
