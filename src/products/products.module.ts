import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { DbModule } from 'src/db/db.module';
import { CategoriesModule } from 'src/categories/categories.module';

@Module({
  imports: [DbModule, CategoriesModule],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
