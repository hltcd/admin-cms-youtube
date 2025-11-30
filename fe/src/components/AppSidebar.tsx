import React from 'react';
import { Layout, Menu } from 'antd';
import {
  CaretRightOutlined,
  DashboardOutlined,
  ShoppingOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

const { Sider } = Layout;

const AppSidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { key: 'dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: 'products', icon: <ShoppingOutlined />, label: 'Products' },
    { key: 'category', icon: <CaretRightOutlined />, label: 'Category' },
    { key: 'users', icon: <UserOutlined />, label: 'Users' },
  ];

  const handleClick = (e: any) => {
    navigate(`/${e.key}`);
  };

  // lấy key theo URL hiện tại
  const selectedKey = location.pathname.split('/')[1] || 'dashboard';

  return (
    <Sider trigger={null} collapsible>
      <div className="text-xl font-bold text-blue-600 text-center py-5">
        Admin Panel
      </div>

      <Menu
        mode="inline"
        selectedKeys={[selectedKey]} // active đúng menu theo URL
        items={items}
        className="h-screen"
        onClick={handleClick}
      />
    </Sider>
  );
};

export default AppSidebar;
