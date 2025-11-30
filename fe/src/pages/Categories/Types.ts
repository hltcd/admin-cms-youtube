export interface CategoryPayload {
  name: string;
  slug: string;
  isActive: boolean;
  isDeleted: boolean;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  pageCount: number;
}

export interface CategoryResponse {
  id: number;
  name: string;
  description?: string;
  isActive: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryListResponse {
  data: CategoryResponse[];
  meta: PaginationMeta;
}
