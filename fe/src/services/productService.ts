import axiosInstance from '../utils/axiosInstance';
import type { ProductListResponse, ProductPayload, Product } from '../pages/Products/Types';

const productService = {
  getProducts: (params?: { page?: number; limit?: number; search?: string }) => {
    return axiosInstance.get<any, ProductListResponse>('/products', { params });
  },

  getProductById: (id: number) => {
    return axiosInstance.get<Product>(`/products/${id}`);
  },

  createProduct: (data: ProductPayload) => {
    return axiosInstance.post<Product>('/products', data);
  },

  updateProduct: (id: number, data: Partial<ProductPayload>) => {
    return axiosInstance.put<Product>(`/products/${id}`, data);
  },

  deleteProduct: (id: number) => {
    return axiosInstance.delete(`/products/${id}`);
  },
};

export default productService;
