import { Controller, Post, Body } from '@nestjs/common';
import { SearchService } from './search.service';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Post()
  async searchProduct(@Body() body: { query: string }) {
    return this.searchService.search(body.query);
  }
}
