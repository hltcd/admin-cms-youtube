import { Modal } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons';

const { confirm } = Modal;

export const useConfirmDelete = () => {
  const confirmDelete = (onOk: () => void, message?: string) => {
    confirm({
      title: 'Xác nhận xoá',
      icon: <ExclamationCircleOutlined />,
      content: message || 'Bạn có chắc chắn muốn xoá mục này?',
      okText: 'Xoá',
      okType: 'danger',
      cancelText: 'Hủy',
      centered: true,
      onOk,
    });
  };

  return { confirmDelete };
};
