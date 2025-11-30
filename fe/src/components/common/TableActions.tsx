import React from 'react';
import { Space, Tooltip, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';

type ExtraAction = {
  icon: React.ReactNode;
  tooltip: string;
  onClick: () => void;
  color?: string;
};

type Props = {
  showEdit?: boolean;
  showDelete?: boolean;
  showView?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onView?: () => void;
  extraActions?: ExtraAction[];
};

const TableActions: React.FC<Props> = ({
  showEdit,
  showDelete,
  showView,
  onEdit,
  onDelete,
  onView,
  extraActions = [],
}) => {
  return (
    <Space>
      {showView && (
        <Tooltip title="Xem chi tiết">
          <EyeOutlined
            style={{ color: '#52c41a', cursor: 'pointer' }}
            onClick={onView}
          />
        </Tooltip>
      )}

      {showEdit && (
        <Tooltip title="Sửa">
          <EditOutlined
            style={{ color: '#1677ff', cursor: 'pointer' }}
            onClick={onEdit}
          />
        </Tooltip>
      )}

      {showDelete && (
        <Popconfirm
          title="Xác nhận xoá?"
          description="Bạn có chắc chắn muốn xoá mục này?"
          okText="Xoá"
          cancelText="Hủy"
          onConfirm={onDelete}
        >
          <DeleteOutlined style={{ color: 'red', cursor: 'pointer' }} />
        </Popconfirm>
      )}

      {extraActions.map((action, idx) => (
        <Tooltip title={action.tooltip} key={idx}>
          <span
            style={{
              color: action.color || '#1677ff',
              cursor: 'pointer',
              fontSize: 16,
            }}
            onClick={action.onClick}
          >
            {action.icon}
          </span>
        </Tooltip>
      ))}
    </Space>
  );
};

export default TableActions;
