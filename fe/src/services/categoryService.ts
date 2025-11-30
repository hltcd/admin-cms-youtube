import type {
  CategoryListResponse,
  CategoryPayload,
  CategoryResponse,
} from '../pages/Categories/Types';
import axiosInstance from '../utils/axiosInstance';

// Kiểu dữ liệu Category

const categoryService = {
  // Lấy danh sách category
  getCategories: (params?: {
    page?: number;
    limit?: number;
    search?: string;
  }) => {
    return axiosInstance.get<any, CategoryListResponse>('/categories', {
      params,
    });
  },

  // Lấy chi tiết theo id
  getCategoryById: (id: number) => {
    return axiosInstance.get<CategoryResponse>(`/categories/${id}`);
  },

  // Tạo mới
  createCategory: (data: CategoryPayload) => {
    return axiosInstance.post<CategoryResponse>('/categories', data);
  },

  // Cập nhật
  updateCategory: (id: number, data: Partial<CategoryPayload>) => {
    return axiosInstance.put<CategoryResponse>(`/categories/${id}`, data);
  },

  // Xoá
  deleteCategory: (id: number) => {
    return axiosInstance.delete(`/categories/${id}`);
  },
};

export default categoryService;
