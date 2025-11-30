export interface Variant {
  size: string;
  price: number;
  stock: number;
}

export interface Color {
  color: string;
  variants: Variant[];
}

export interface Product {
  id: number;
  name: string;
  description: string;
  category: { id: number; name: string };
  colors: Color[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductPayload {
  name: string;
  description: string;
  categoryId: number;
  colors?: Color[];
}

export interface ProductListResponse {
  data: Product[];
  meta: {
    total: number;
    page: number;
    limit: number;
    pageCount: number;
  };
}
