import { useState, useEffect } from 'react';
import { Layout, Typography, Card, Button, Space, Spin, Alert, Table, Tag } from 'antd';
import { ApiOutlined, ReloadOutlined } from '@ant-design/icons';

const { Content } = Layout;
const { Title, Paragraph } = Typography;

function ApiPage() {
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error('Không thể tải dữ liệu');
      }
      const data = await response.json();
      setPosts(data.slice(0, 10)); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: 'User ID',
      dataIndex: 'userId',
      key: 'userId',
      width: 100,
    },
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
    },
    {
      title: 'Nội dung',
      dataIndex: 'body',
      key: 'body',
      ellipsis: true,
      render: (text) => (
        <span style={{ maxWidth: '300px', display: 'block' }}>
          {text}
        </span>
      ),
    },
  ];

  return (
    <Content style={{ padding: '50px', minHeight: '100vh', background: '#f0f2f5' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <Card
          style={{
            marginBottom: '24px',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <div>
              <Title level={2} style={{ marginBottom: '8px' }}>
                <ApiOutlined style={{ marginRight: '8px', color: '#1890ff' }} />
                Gọi API - GET Request
              </Title>
              <Paragraph style={{ color: '#666', fontSize: '16px' }}>
                Ví dụ về cách gọi API GET request sử dụng fetch API với dummy JSON từ JSONPlaceholder
              </Paragraph>
            </div>

            <Space>
              <Button
                type="primary"
                icon={<ReloadOutlined />}
                onClick={fetchPosts}
                loading={loading}
                size="large"
              >
                Tải lại dữ liệu
              </Button>
              <Tag color="blue">
                Endpoint: {import.meta.env.VITE_API_URL || 'https://jsonplaceholder.typicode.com/posts'}
              </Tag>
            </Space>

            {error && (
              <Alert
                message="Lỗi"
                description={error}
                type="error"
                showIcon
                closable
                onClose={() => setError(null)}
              />
            )}
          </Space>
        </Card>

        <Card
          style={{
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          <Title level={3} style={{ marginBottom: '16px' }}>
            Danh sách Posts
          </Title>
          
          {loading ? (
            <div style={{ textAlign: 'center', padding: '50px' }}>
              <Spin size="large" />
              <div style={{ marginTop: '16px', color: '#666' }}>
                Đang tải dữ liệu...
              </div>
            </div>
          ) : (
            <Table
              columns={columns}
              dataSource={posts}
              rowKey="id"
              pagination={{
                pageSize: 5,
                showSizeChanger: false,
                showTotal: (total) => `Tổng cộng ${total} bài viết`,
              }}
              scroll={{ x: 'max-content' }}
            />
          )}
        </Card>

        <Card
          style={{
            marginTop: '24px',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            background: '#fafafa'
          }}
        >
          <Title level={4} style={{ marginBottom: '12px' }}>
            Code Example
          </Title>
          <pre
            style={{
              background: '#282c34',
              color: '#abb2bf',
              padding: '16px',
              borderRadius: '8px',
              overflow: 'auto',
              fontSize: '14px',
              lineHeight: '1.5'
            }}
          >
{`// Sử dụng biến môi trường từ .env
const apiUrl = import.meta.env.VITE_API_URL || 
  'https://jsonplaceholder.typicode.com/posts';

const fetchPosts = async () => {
  setLoading(true);
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error('Không thể tải dữ liệu');
    }
    const data = await response.json();
    setPosts(data);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};`}
          </pre>
        </Card>
      </div>
    </Content>
  );
}

export default ApiPage;

