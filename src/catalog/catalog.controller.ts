import { Controller, Get, Param, Query } from '@nestjs/common';
import { CatalogService } from './catalog.service';
import { FindCatalogDto } from './dto/find-catalog.dto';

@Controller('catalogo')
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get()
  findAll(@Query() filters: FindCatalogDto) {
    return this.catalogService.findAll(filters);
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.catalogService.findOne(slug);
  }
}
