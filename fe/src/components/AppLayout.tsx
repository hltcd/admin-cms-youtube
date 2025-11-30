import React from 'react';
import { Layout } from 'antd';
import AppHeader from './AppHeader';
import AppSidebar from './AppSidebar';
import { Outlet } from 'react-router-dom';

const { Content } = Layout;

const AppLayout: React.FC = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <AppSidebar />

      <Layout>
        <AppHeader />
        <Content
          style={{
            padding: 24,
            minHeight: 280,
            borderRadius: 8,
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          <Outlet /> {/* render page theo route */}
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
