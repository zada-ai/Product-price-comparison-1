export declare class SearchService {
    search(query: string): Promise<{
        query: string;
        results: {
            website: string;
            title: string;
            price: string;
            link: string;
        }[];
    }>;
}
