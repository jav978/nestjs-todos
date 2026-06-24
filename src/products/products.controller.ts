import { Controller, Get } from '@nestjs/common';

@Controller()
export class ProductsController {
  @Get('/products')
  getProducts() {
    return 'Listado de productos';
  }
}
