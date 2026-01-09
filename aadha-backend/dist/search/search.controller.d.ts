import { SearchService } from './search.service';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    searchProduct(body: {
        query: string;
    }): Promise<{
        query: string;
        results: {
            website: string;
            title: string;
            price: string;
            link: string;
        }[];
    }>;
}
