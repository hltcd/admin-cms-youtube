import React, { useContext } from 'react';
import { Layout, Dropdown, Avatar, Menu } from 'antd';
import { UserOutlined, BulbOutlined, MoonOutlined } from '@ant-design/icons';
import { ThemeContext } from '../context/ThemeContext';

const { Header } = Layout;

const AppHeader: React.FC = () => {
  const { isDark, toggleTheme } = useContext(ThemeContext);

  const menu = (
    <Menu
      items={[
        { key: 'profile', label: 'Profile' },
        { key: 'settings', label: 'Settings' },
        { key: 'logout', label: 'Logout' },
      ]}
    />
  );

  return (
    <Header className="flex justify-between items-center px-6 shadow-sm ">
      <div></div>
      <div className="flex items-center gap-4">
        {/* Toggle theme */}
        <button
          onClick={toggleTheme}
          className="text-lg cursor-pointer hover:text-blue-500 transition-colors"
        >
          {isDark ? <BulbOutlined /> : <MoonOutlined />}
        </button>

        {/* Avatar dropdown */}
        <Dropdown overlay={menu} placement="bottomRight">
          <Avatar
            size="large"
            icon={<UserOutlined />}
            className="cursor-pointer"
          />
        </Dropdown>
      </div>
    </Header>
  );
};

export default AppHeader;
