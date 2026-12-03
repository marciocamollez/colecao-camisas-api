
import { Injectable, NotFoundException } from '@nestjs/common';
import { CatalogItem } from './interfaces/catalog-item.interface';
import { FindCatalogDto } from './dto/find-catalog.dto';

@Injectable()
export class CatalogService {
  private readonly catalog: CatalogItem[] = [
    {
      slug: 'camisa-palmeiras-puma-2026-home',
      team: 'Palmeiras',
      season: '2026',
      brand: 'Puma',
      size: 'G',
      model: 'Home',
      condition: 'Usada',
      status: 'Coleção',
    },
    {
      slug: 'camisa-nottingham-forest-adidas-2023-away',
      team: 'Nottingham Forest',
      season: '2023',
      brand: 'Adidas',
      size: 'M',
      model: 'Away',
      condition: 'Nova',
      status: 'À venda',
    },
  ];

  findAll(filters: FindCatalogDto): CatalogItem[] {
    return this.catalog.filter((item) => {
      const matchesTeam = !filters.team || item.team.toLowerCase() === filters.team.toLowerCase();;
      const matchesSeason = !filters.season || item.season === filters.season;

      return matchesTeam && matchesSeason;
    });
  }

  findOne(slug: string): CatalogItem {
    const item = this.catalog.find(
      (item) => item.slug === slug,
    );

    if (!item) {
      throw new NotFoundException('Peça não encontrada');
    }

    return item;
  }
}
