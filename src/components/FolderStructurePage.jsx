import { useState } from 'react';
import { Layout, Typography, Card, Tabs, Tree, Space, Tag, Divider } from 'antd';
import { FolderOutlined, FileOutlined } from '@ant-design/icons';

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

function FolderStructurePage() {
  const [activeTab, setActiveTab] = useState('flat');

  const flatStructure = [
    {
      title: 'components',
      key: 'components',
      icon: <FolderOutlined />,
      children: [
        { title: 'HomePage.jsx', key: 'homepage', icon: <FileOutlined />, isLeaf: true },
        { title: 'Navigation.jsx', key: 'navigation', icon: <FileOutlined />, isLeaf: true }
      ]
    },
    {
      title: 'hooks',
      key: 'hooks',
      icon: <FolderOutlined />,
      children: [
        { title: 'useNavigation.js', key: 'usenav', icon: <FileOutlined />, isLeaf: true },
        { title: 'useTheme.js', key: 'usetheme', icon: <FileOutlined />, isLeaf: true }
      ]
    },
    {
      title: 'contexts',
      key: 'contexts',
      icon: <FolderOutlined />,
      children: [
        { title: 'AppContext.jsx', key: 'appcontext', icon: <FileOutlined />, isLeaf: true }
      ]
    },
    {
      title: 'services',
      key: 'services',
      icon: <FolderOutlined />,
      children: [
        { title: 'buildToolService.js', key: 'buildtool', icon: <FileOutlined />, isLeaf: true },
        { title: 'storageService.js', key: 'storage', icon: <FileOutlined />, isLeaf: true }
      ]
    },
    {
      title: 'utils',
      key: 'utils',
      icon: <FolderOutlined />,
      children: [
        { title: 'constants.js', key: 'constants', icon: <FileOutlined />, isLeaf: true },
        { title: 'helpers.js', key: 'helpers', icon: <FileOutlined />, isLeaf: true }
      ]
    },
    { title: 'App.jsx', key: 'app', icon: <FileOutlined />, isLeaf: true },
    { title: 'main.jsx', key: 'main', icon: <FileOutlined />, isLeaf: true },
    { title: 'index.css', key: 'index', icon: <FileOutlined />, isLeaf: true }
  ];

  const featureStructure = [
    {
      title: 'auth',
      key: 'auth',
      icon: <FolderOutlined />,
      children: [
        { title: 'Login.jsx', key: 'login', icon: <FileOutlined />, isLeaf: true },
        { title: 'useAuth.js', key: 'useauth', icon: <FileOutlined />, isLeaf: true }
      ]
    },
    {
      title: 'dashboard',
      key: 'dashboard',
      icon: <FolderOutlined />,
      children: [
        { title: 'Dashboard.jsx', key: 'dashboardcomp', icon: <FileOutlined />, isLeaf: true },
        { title: 'DashboardStats.jsx', key: 'stats', icon: <FileOutlined />, isLeaf: true }
      ]
    },
    {
      title: 'profile',
      key: 'profile',
      icon: <FolderOutlined />,
      children: [
        { title: 'Profile.jsx', key: 'profilecomp', icon: <FileOutlined />, isLeaf: true }
      ]
    },
    {
      title: 'shared',
      key: 'shared',
      icon: <FolderOutlined />,
      children: [
        { title: 'Button.jsx', key: 'button', icon: <FileOutlined />, isLeaf: true },
        { title: 'Modal.jsx', key: 'modal', icon: <FileOutlined />, isLeaf: true }
      ]
    },
    { title: 'App.jsx', key: 'app', icon: <FileOutlined />, isLeaf: true },
    { title: 'main.jsx', key: 'main', icon: <FileOutlined />, isLeaf: true }
  ];

  return (
    <Content style={{ padding: '40px', minHeight: '100vh', background: '#f0f2f5' }}>
      <Card style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <Title level={2} style={{ marginBottom: '10px' }}>
          Các Mẫu Cấu Trúc Thư Mục
        </Title>
        <Paragraph style={{ fontSize: '16px', color: '#666' }}>
          Tìm hiểu các cách khác nhau để tổ chức file trong dự án React của bạn
        </Paragraph>

        <Divider />

        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={[
            {
              key: 'flat',
              label: (
                <Space>
                  <FolderOutlined />
                  <span>Cấu Trúc Phẳng</span>
                </Space>
              ),
              children: (
                <div>
                  <Space direction="vertical" size="large" style={{ width: '100%' }}>
                    <div>
                      <Title level={4}>Cấu Trúc Phẳng là gì?</Title>
                      <Paragraph>
                        Cấu trúc phẳng tổ chức file theo loại thay vì theo chức năng. Tất cả components,
                        hooks, contexts và services được nhóm lại trong các thư mục riêng biệt.
                      </Paragraph>
                      <Tag color="blue">Đơn giản</Tag>
                      <Tag color="blue">Dễ điều hướng</Tag>
                      <Tag color="blue">Tốt cho dự án nhỏ</Tag>
                    </div>

                    <Card title="Ví dụ Cấu Trúc" style={{ background: '#fafafa' }}>
                      <Tree
                        showIcon
                        defaultExpandAll
                        treeData={flatStructure}
                      />
                    </Card>

                    <div>
                      <Title level={4}>Ưu điểm:</Title>
                      <ul>
                        <li>Dễ tìm file theo loại</li>
                        <li>Mô hình đơn giản</li>
                        <li>Hoạt động tốt cho dự án nhỏ đến trung bình</li>
                      </ul>

                      <Title level={4} style={{ marginTop: '20px' }}>Nhược điểm:</Title>
                      <ul>
                        <li>Có thể trở nên lộn xộn trong dự án lớn</li>
                        <li>Các file liên quan bị tách rời</li>
                        <li>Khó hiểu ranh giới chức năng</li>
                      </ul>
                    </div>
                  </Space>
                </div>
              )
            },
            {
              key: 'feature',
              label: (
                <Space>
                  <FolderOutlined />
                  <span>Cấu Trúc Theo Chức Năng</span>
                </Space>
              ),
              children: (
                <div>
                  <Space direction="vertical" size="large" style={{ width: '100%' }}>
                    <div>
                      <Title level={4}>Cấu Trúc Theo Chức Năng là gì?</Title>
                      <Paragraph>
                        Cấu trúc theo chức năng tổ chức file theo các tính năng nghiệp vụ hoặc domain. Mỗi chức năng
                        chứa các components, hooks và file liên quan của riêng nó.
                      </Paragraph>
                      <Tag color="green">Có thể mở rộng</Tag>
                      <Tag color="green">Tập trung vào chức năng</Tag>
                      <Tag color="green">Tốt cho dự án lớn</Tag>
                    </div>

                    <Card title="Example Structure" style={{ background: '#fafafa' }}>
                      <Tree
                        showIcon
                        defaultExpandAll
                        treeData={featureStructure}
                      />
                    </Card>

                    <div>
                      <Title level={4}>Ưu điểm:</Title>
                      <ul>
                        <li>Các file liên quan được nhóm lại với nhau</li>
                        <li>Dễ hiểu ranh giới chức năng</li>
                        <li>Mở rộng tốt cho dự án lớn</li>
                        <li>Tổ chức code tốt hơn</li>
                      </ul>

                      <Title level={4} style={{ marginTop: '20px' }}>Nhược điểm:</Title>
                      <ul>
                        <li>Có thể có code trùng lặp giữa các chức năng</li>
                        <li>Cần kỷ luật để duy trì</li>
                        <li>Có thể cần thư mục shared components</li>
                      </ul>
                    </div>
                  </Space>
                </div>
              )
            }
          ]}
        />
      </Card>
    </Content>
  );
}

export default FolderStructurePage;

