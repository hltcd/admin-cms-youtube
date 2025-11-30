import React, { useContext, useState, useEffect } from 'react';
import { Button, message } from 'antd';
import { ThemeContext } from '../../context/ThemeContext';
import ProductsTable from './ProductsTable';
import ProductModal from './ProductsModal';
import productService from '../../services/productService';
import type { Product } from './Types';

const ProductsPage: React.FC = () => {
  const { isDark } = useContext(ThemeContext);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await productService.getProducts({ limit: 100 });
      // @ts-ignore
      setProducts(res.data?.data || []);
    } catch (error) {
      console.error('Failed to fetch products:', error);
      message.error('Không thể tải danh sách sản phẩm');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: 24,
        borderRadius: 8,
        background: isDark ? '#262626' : '#ffffff', // phân biệt rõ với content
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
        <Button type="primary" onClick={() => setIsModalVisible(true)}>
          + Tạo sản phẩm mới
        </Button>
      </div>

      <ProductsTable products={products} loading={loading} />

      <ProductModal
        open={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onSuccess={fetchProducts}
      />
    </div>
  );
};

export default ProductsPage;
