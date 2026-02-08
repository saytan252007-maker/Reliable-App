
export interface Product {
  id: string;
  name: string;
  price: string;
  currency: string;
  store: string;
  rating: number;
  reviewsCount: number;
  reliabilityScore: number; // 0-100
  imageUrl: string;
  sourceUrl: string;
  pros: string[];
  cons: string[];
  summary: string;
}

export interface SearchResult {
  products: Product[];
  expertAdvice: string;
  sources: { title: string; uri: string }[];
}

export enum SortOption {
  BEST_VALUE = 'Best Value',
  LOWEST_PRICE = 'Lowest Price',
  HIGHEST_RELIABILITY = 'Highest Reliability',
}
