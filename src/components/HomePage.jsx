import { Layout, Typography, Card, Row, Col, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { FolderOutlined, BuildOutlined, EnvironmentOutlined, RocketOutlined } from '@ant-design/icons';

const { Content } = Layout;
const { Title, Paragraph } = Typography;

function HomePage() {
  const navigate = useNavigate();

  const topics = [
    {
      title: 'Cấu Trúc Thư Mục',
      icon: <FolderOutlined style={{ fontSize: '48px', color: '#1890ff' }} />,
      description: 'Tìm hiểu về cấu trúc phẳng và cấu trúc theo chức năng',
      path: '/folder-structure'
    },
    {
      title: 'Công Cụ Build',
      icon: <BuildOutlined style={{ fontSize: '48px', color: '#52c41a' }} />,
      description: 'So sánh Vite, Create React App và Webpack',
      path: '/build-tools'
    },
    {
      title: 'Biến Môi Trường',
      icon: <EnvironmentOutlined style={{ fontSize: '48px', color: '#faad14' }} />,
      description: 'Quản lý biến môi trường trong dự án React',
      path: '/environment'
    },
    {
      title: 'Build Production',
      icon: <RocketOutlined style={{ fontSize: '48px', color: '#f5222d' }} />,
      description: 'Build production và các cân nhắc khi triển khai',
      path: '/production'
    }
  ];

  return (
    <Content style={{ padding: '50px', minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <Title level={1} style={{ color: 'white', marginBottom: '20px' }}>
          React Tutorial: Cấu Trúc Thư Mục & Công Cụ Build
        </Title>
        <Paragraph style={{ color: 'white', fontSize: '18px', maxWidth: '800px', margin: '0 auto' }}>
          Khám phá các mẫu cấu trúc thư mục được khuyến nghị, công cụ build và thực hành tốt nhất cho dự án React
        </Paragraph>
      </div>

      <Row gutter={[24, 24]} justify="center">
        {topics.map((topic, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card
              hoverable
              style={{
                height: '100%',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                transition: 'all 0.3s'
              }}
              bodyStyle={{ textAlign: 'center', padding: '30px' }}
              onClick={() => navigate(topic.path)}
            >
              <div style={{ marginBottom: '20px' }}>{topic.icon}</div>
              <Title level={4} style={{ marginBottom: '12px' }}>
                {topic.title}
              </Title>
              <Paragraph style={{ color: '#666', marginBottom: '20px' }}>
                {topic.description}
              </Paragraph>
              <Button type="primary" size="large" block>
                Tìm Hiểu Thêm
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </Content>
  );
}

export default HomePage;

