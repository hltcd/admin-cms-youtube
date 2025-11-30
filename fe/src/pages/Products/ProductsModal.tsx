import React, { useEffect, useState } from 'react';
import { Form, Input, Select, message } from 'antd';
import AppModal from '../../components/common/AppModal';
import categoryService from '../../services/categoryService';
import productService from '../../services/productService';
import type { CategoryResponse } from '../Categories/Types';

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

const ProductModal: React.FC<Props> = ({ open, onClose, onSuccess }) => {
  const [form] = Form.useForm();
  const [categories, setCategories] = useState<CategoryResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      fetchCategories();
    }
  }, [open]);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await categoryService.getCategories({ limit: 100 });
      // @ts-ignore
      setCategories(res.data?.data || []);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      message.error('Không thể tải danh sách danh mục');
    } finally {
      setLoading(false);
    }
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      await productService.createProduct(values);
      message.success('Tạo sản phẩm thành công!');
      form.resetFields();
      onSuccess?.();
      onClose();
    } catch (err) {
      console.error(err);
      message.error('Có lỗi xảy ra khi tạo sản phẩm');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppModal
      title="Tạo sản phẩm mới"
      open={open}
      onCancel={onClose}
      onOk={handleOk}
      okText="Tạo"
      cancelText="Hủy"
      confirmLoading={submitting}
    >
      <Form layout="vertical" form={form}>
        <Form.Item
          label="Tên sản phẩm"
          name="name"
          rules={[{ required: true, message: 'Nhập tên sản phẩm!' }]}
        >
          <Input placeholder="Nhập tên sản phẩm" />
        </Form.Item>

        <Form.Item
          label="Mô tả"
          name="description"
          rules={[{ required: true, message: 'Nhập mô tả!' }]}
        >
          <Input.TextArea placeholder="Nhập mô tả" rows={3} />
        </Form.Item>

        <Form.Item
          label="Danh mục"
          name="categoryId"
          rules={[{ required: true, message: 'Vui lòng chọn danh mục!' }]}
        >
          <Select
            placeholder="Chọn danh mục"
            loading={loading}
            allowClear
          >
            {categories.map((cat) => (
              <Select.Option key={cat.id} value={cat.id}>
                {cat.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </AppModal>
  );
};

export default ProductModal;
