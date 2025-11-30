import { Table, Tag } from 'antd';
import React, { useContext, useState } from 'react';
import TableActions from '../../components/common/TableActions';
import { ThemeContext } from '../../context/ThemeContext';
import type { CategoryResponse } from './Types';

type Props = {
  categories: CategoryResponse[];
  total: number; // tổng số categories từ backend
  page: number; // trang hiện tại
  pageSize: number; // số bản ghi / trang
  loading: boolean;
  onPageChange: (page: number, pageSize: number) => void; // callback khi đổi trang
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
};

const CategoriesTable: React.FC<Props> = ({
  categories,
  total,
  page,
  pageSize,
  onPageChange,
  loading,
  onDelete,
  onEdit,
}) => {
  const { isDark } = useContext(ThemeContext);

  const columns = [
    {
      title: 'Tên danh mục',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <b>{text}</b>,
    },
    {
      title: 'Slug',
      dataIndex: 'slug',
      key: 'slug',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (active: boolean) =>
        active ? <Tag color="green">Hoạt động</Tag> : <Tag color="red">Ẩn</Tag>,
    },
    {
      title: 'Hành động',
      key: 'actions',
      render: (_: any, record: CategoryResponse) => (
        <TableActions
          showEdit
          showDelete
          onEdit={() => {
            onEdit(record.id);
          }}
          onDelete={() => onDelete(record.id)}
        />
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={categories}
      loading={loading}
      rowKey="id"
      pagination={{
        current: page,
        pageSize,
        total,
        showSizeChanger: true,
        onChange: onPageChange,
      }}
     
    />
  );
};

export default CategoriesTable;
