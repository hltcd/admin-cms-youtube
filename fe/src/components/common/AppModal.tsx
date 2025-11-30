import React from 'react';
import { Modal, type ModalProps } from 'antd';

type AppModalProps = ModalProps & {
  // Bạn có thể thêm props custom ở đây nếu cần
};

const AppModal: React.FC<AppModalProps> = ({ children, ...rest }) => {
  return (
    <Modal
      centered
      destroyOnHidden
      maskClosable={false}
      {...rest} // kế thừa toàn bộ attr của AntD Modal
    >
      {children}
    </Modal>
  );
};

export default AppModal;
