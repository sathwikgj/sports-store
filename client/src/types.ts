export type Product = {
  _id: string;
  name: string;
  brand?: string;
  sport?: string;
  category?: string;
  description?: string;
  priceCents: number;
  currency: string;
  images: string[];
  rating?: number;
  inStock?: boolean;
  tags: string[];
  source: {
    provider: string;
    externalId: string;
    url?: string;
    fetchedAt?: string;
  };
};

export type ProductListResponse = {
  items: Product[];
  page: number;
  limit: number;
  total: number;
};

