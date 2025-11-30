import { Button, Spin, message } from 'antd';
import React, { useContext, useEffect, useState } from 'react';
import FilterBar from '../../components/common/FilterBar';
import { ThemeContext } from '../../context/ThemeContext';
import categoryService from '../../services/categoryService';
import CategoryModal from './CategoriesModal';
import CategoriesTable from './CategoriesTable';
import type { CategoryResponse, PaginationMeta } from './Types';

const CategoriesPage: React.FC = () => {
  const { isDark } = useContext(ThemeContext);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | undefined>(undefined);
  // ✅ Gom toàn bộ query param vào đây
  const [query, setQuery] = useState<{
    page: number;
    limit: number;
    search?: string;
    meta?: PaginationMeta;
    isActive?: string;
  }>({
    page: 1,
    limit: 10,
    search: '',
    isActive: '',
  });

  // Khi click Edit
  const handleEdit = (id: number) => {
    setEditingId(id);
    setIsModalVisible(true);
  };

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await categoryService.getCategories(query);
      setCategories(res.data);
      setQuery((prev) => ({
        ...prev,
        page: res.meta.page,
        limit: res.meta.limit,
      })); // đồng bộ lại nếu BE có thay đổi
    } catch (err) {
      console.error(err);
      message.error('Không thể tải danh mục');
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async (id: number) => {
    await categoryService
      .deleteCategory(id)
      .then(() => {
        fetchCategories();
        message.success('Xoá danh mục thành công');
      })
      .catch((e) => {
        message.success('Có lỗi xảy ra khi xoá danh mục');
      });
  };

  useEffect(() => {
    fetchCategories();
  }, [query.page, query.limit, query.search, query.isActive]); // dependency

  return (
    <div
      style={{
        padding: 24,
        borderRadius: 8,
        background: isDark ? '#262626' : '#ffffff',
        boxShadow: isDark
          ? '0 2px 8px rgba(0,0,0,0.6)'
          : '0 2px 8px rgba(0,0,0,0.1)',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}
      >
        <FilterBar
          filters={[
            {
              type: 'input',
              name: 'search',
              placeholder: 'Tìm kiếm danh mục',
              label: 'Tìm kiếm',
            },
            {
              type: 'select',
              name: 'isActive',
              placeholder: 'Trạng thái',
              options: [
                { label: 'Tất cả', value: '' },
                { label: 'Hoạt động', value: 'true' },
                { label: 'Không hoạt động', value: 'false' },
              ],
              label: 'Trạng thái',
            },
          ]}
          onChange={(values) => {
            setQuery((prev) => ({ ...prev, ...values, page: 1 })); // reset về page 1 khi filter
          }}
        />

        <Button type="primary" onClick={() => setIsModalVisible(true)}>
          + Tạo danh mục mới
        </Button>
      </div>

      <CategoriesTable
        loading={loading}
        page={query.page}
        pageSize={query.limit}
        total={query?.meta?.total ?? 0}
        categories={categories}
        onPageChange={(newPage, newSize) => {
          setQuery((prev) => ({ ...prev, page: newPage, limit: newSize }));
        }}
        onDelete={onDelete}
        onEdit={handleEdit} // ✅ thêm
      />

      <CategoryModal
        open={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onSuccess={() => {
          fetchCategories();
        }}
        categoryId={editingId}
      />
    </div>
  );
};

export default CategoriesPage;
