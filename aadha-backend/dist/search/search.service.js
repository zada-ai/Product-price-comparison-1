"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchService = void 0;
const common_1 = require("@nestjs/common");
let SearchService = class SearchService {
    async search(query) {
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
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = __decorate([
    (0, common_1.Injectable)()
], SearchService);
//# sourceMappingURL=search.service.js.map