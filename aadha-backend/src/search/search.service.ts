import { Injectable } from '@nestjs/common';

@Injectable()
export class SearchService {
  async search(query: string) {
    // Mock data (simulate multiple ecommerce sites)
    return {
      query,
      results: [
        {
          website: 'Amazon',
          title: `${query} - Sample Product`,
          price: '₹1,999',
          link: 'https://amazon.in/sample-product',
        },
        {
          website: 'Flipkart',
          title: `${query} - Sample Product`,
          price: '₹1,899',
          link: 'https://flipkart.com/sample-product',
        },
        {
          website: 'Meesho',
          title: `${query} - Sample Product`,
          price: '₹1,750',
          link: 'https://meesho.com/sample-product',
        },
      ],
    };
  }
}
