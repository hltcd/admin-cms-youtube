import React, { useContext } from 'react';
import { Table, Tag } from 'antd';
import { ThemeContext } from '../../context/ThemeContext';
import type { Product, Color } from './Types';

type Props = {
  products: Product[];
  loading?: boolean;
};

const ProductsTable: React.FC<Props> = ({ products, loading }) => {
  const { isDark } = useContext(ThemeContext);

  const columns = [
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <b>{text}</b>,
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Danh mục',
      dataIndex: ['category', 'name'],
      key: 'category',
      render: (name: string) => <Tag color="blue">{name}</Tag>,
    },
    {
      title: 'Màu sắc',
      dataIndex: 'colors',
      key: 'colors',
      render: (colors: Color[]) =>
        colors.map((c) => <Tag key={c.color}>{c.color}</Tag>),
    },
    {
      title: 'Biến thể',
      key: 'variants',
      render: (_: any, record: Product) =>
        record.colors.flatMap((c) =>
          c.variants.map((v, idx) => (
            <div key={c.color + idx}>
              {c.color} - Size {v.size} | Giá: {v.price.toLocaleString()}₫ |
              Tồn: {v.stock}
            </div>
          ))
        ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={products}
      rowKey="id"
      loading={loading}
      pagination={false}
      style={{
        background: isDark ? '#141414' : '#fff',
        color: isDark ? '#f0f0f0' : '#000',
      }}
    />
  );
};

export default ProductsTable;
