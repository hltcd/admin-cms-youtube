import { Form, Input, Switch } from 'antd';
import React, { useEffect } from 'react';
import AppModal from '../../components/common/AppModal';
import categoryService from '../../services/categoryService';

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  categoryId?: number; // ✅ thêm
};

const CategoryModal: React.FC<Props> = ({
  open,
  onClose,
  onSuccess,
  categoryId,
}) => {
  const [form] = Form.useForm();

  // ✅ Khi edit → fetch detail
  useEffect(() => {
    if (categoryId) {
      categoryService.getCategoryById(categoryId).then((res) => {
        console.log(res);
        form.setFieldsValue(res);
      });
    } else {
      form.resetFields();
    }
  }, [categoryId, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const newObj = {
        ...values,
        isActive: values.isActive ? values.isActive : false,
      };

      if (categoryId) {
        await categoryService.updateCategory(categoryId, values);
      } else {
        await categoryService.createCategory(newObj).then(() => {});
      }

      form.resetFields();
      onClose();
      onSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <AppModal
      title={categoryId ? 'Chỉnh sửa danh mục' : 'Tạo danh mục mới'}
      open={open}
      onCancel={onClose}
      onOk={handleOk}
      okText="Tạo"
      cancelText="Hủy"
    >
      <Form layout="vertical" form={form}>
        <Form.Item
          label="Tên danh mục"
          name="name"
          rules={[{ required: true, message: 'Nhập tên danh mục!' }]}
        >
          <Input placeholder="Nhập tên danh mục" />
        </Form.Item>

        <Form.Item
          label="Slug"
          name="slug"
          rules={[{ required: true, message: 'Nhập slug!' }]}
        >
          <Input placeholder="Ví dụ: thoi-trang" />
        </Form.Item>

        <Form.Item label="Trạng thái" name="isActive" valuePropName="checked">
          <Switch />
        </Form.Item>
      </Form>
    </AppModal>
  );
};

export default CategoryModal;
