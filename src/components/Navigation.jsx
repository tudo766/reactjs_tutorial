import { Layout, Menu, Typography, Button, Space } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { HomeOutlined, FolderOutlined, BuildOutlined, EnvironmentOutlined, RocketOutlined, ApiOutlined } from '@ant-design/icons';
import { useApp } from '../contexts/AppContext';
import { ROUTES } from '../utils/constants';

const { Header } = Layout;
const { Title } = Typography;

function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { markSectionVisited } = useApp();

  const menuItems = [
    {
      key: ROUTES.HOME,
      icon: <HomeOutlined />,
      label: 'Trang Chủ'
    },
    {
      key: ROUTES.FOLDER_STRUCTURE,
      icon: <FolderOutlined />,
      label: 'Cấu Trúc Thư Mục'
    },
    {
      key: ROUTES.BUILD_TOOLS,
      icon: <BuildOutlined />,
      label: 'Công Cụ Build'
    },
    {
      key: ROUTES.ENVIRONMENT,
      icon: <EnvironmentOutlined />,
      label: 'Biến Môi Trường'
    },
    {
      key: ROUTES.PRODUCTION,
      icon: <RocketOutlined />,
      label: 'Production'
    },
    {
      key: ROUTES.API,
      icon: <ApiOutlined />,
      label: 'API'
    }
  ];

  const handleMenuClick = ({ key }) => {
    navigate(key);
    markSectionVisited(key);
  };

  return (
    <Header
      style={{
        background: '#fff',
        padding: '0 24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}
    >
      <Space>
        <Title level={4} style={{ margin: 0, color: '#1890ff' }}>
          React Tutorial
        </Title>
      </Space>
      <Menu
        mode="horizontal"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={handleMenuClick}
        style={{ flex: 1, justifyContent: 'flex-end', border: 'none' }}
      />
    </Header>
  );
}

export default Navigation;

