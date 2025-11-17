import { useState, useEffect } from 'react';
import { Layout, Typography, Card, Input, Button, Space, Divider, Alert, Tag } from 'antd';
import { EnvironmentOutlined, CopyOutlined, CheckCircleOutlined } from '@ant-design/icons';

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

function EnvironmentPage() {
  const [envVars, setEnvVars] = useState({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const vars = {
      NODE_ENV: import.meta.env.MODE,
      VITE_APP_TITLE: import.meta.env.VITE_APP_TITLE || 'React Tutorial',
      VITE_API_URL: import.meta.env.VITE_API_URL || 'Chưa đặt'
    };
    setEnvVars(vars);
  }, []);

  const handleCopy = () => {
    const envExample = `VITE_APP_TITLE=Ứng dụng React của tôi
VITE_API_URL=https://api.example.com
VITE_API_KEY=your_api_key_here`;
    navigator.clipboard.writeText(envExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const envFileContent = `# .env.development
VITE_APP_TITLE=React Tutorial
VITE_API_URL=http://localhost:3000/api

# .env.production
VITE_APP_TITLE=Ứng dụng Production
VITE_API_URL=https://api.production.com`;

  return (
    <Content style={{ padding: '40px', minHeight: '100vh', background: '#f0f2f5' }}>
      <Card style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <Title level={2} style={{ marginBottom: '10px' }}>
          Quản Lý Biến Môi Trường
        </Title>
        <Paragraph style={{ fontSize: '16px', color: '#666' }}>
          Tìm hiểu cách quản lý biến môi trường trong dự án React với Vite
        </Paragraph>

        <Divider />

        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Card title="Biến Môi Trường Hiện Tại" style={{ background: '#fafafa' }}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              {Object.entries(envVars).map(([key, value]) => (
                <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text strong style={{ fontFamily: 'monospace' }}>{key}:</Text>
                  <Tag color={value === 'Chưa đặt' ? 'default' : 'blue'}>{value}</Tag>
                </div>
              ))}
            </Space>
          </Card>

          <Card title="Cách Sử Dụng Biến Môi Trường">
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div>
                <Title level={4}>1. Tạo file .env</Title>
                <Paragraph>
                  Tạo file môi trường trong thư mục gốc của dự án. Vite sử dụng tiền tố <Text code>VITE_</Text> cho
                  các biến phía client.
                </Paragraph>
                <pre style={{ marginTop: '10px', padding: '16px', background: '#f5f5f5', borderRadius: '4px', overflow: 'auto' }}>
                  <code>{envFileContent}</code>
                </pre>
              </div>

              <div>
                <Title level={4}>2. Truy cập trong code</Title>
                <Paragraph>
                  Sử dụng <Text code>import.meta.env</Text> để truy cập biến môi trường trong Vite.
                </Paragraph>
                <pre style={{ marginTop: '10px', padding: '16px', background: '#f5f5f5', borderRadius: '4px', overflow: 'auto' }}>
                  <code>{`const apiUrl = import.meta.env.VITE_API_URL;
const appTitle = import.meta.env.VITE_APP_TITLE;

console.log('API URL:', apiUrl);
console.log('App Title:', appTitle);`}</code>
                </pre>
              </div>

              <div>
                <Title level={4}>3. Các môi trường khác nhau</Title>
                <ul>
                  <li>
                    <Text code>.env</Text> - được tải trong mọi trường hợp
                  </li>
                  <li>
                    <Text code>.env.local</Text> - được tải trong mọi trường hợp, bị git bỏ qua
                  </li>
                  <li>
                    <Text code>.env.[mode]</Text> - chỉ được tải trong mode được chỉ định
                  </li>
                  <li>
                    <Text code>.env.[mode].local</Text> - chỉ được tải trong mode được chỉ định, bị git bỏ qua
                  </li>
                </ul>
              </div>
            </Space>
          </Card>

          <Card title="Thực Hành Tốt Nhất">
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <Alert
                message="Bảo Mật"
                description="Không bao giờ commit dữ liệu nhạy cảm như API keys hoặc secrets. Sử dụng .env.local cho phát triển local và thêm nó vào .gitignore."
                type="warning"
                showIcon
              />
              <Alert
                message="Quy Ước Đặt Tên"
                description="Trong Vite, chỉ các biến có tiền tố VITE_ mới được expose cho client-side code. Điều này ngăn chặn việc vô tình expose server-side secrets."
                type="info"
                showIcon
              />
              <div>
                <Title level={5}>Ví dụ file .env.example:</Title>
                <TextArea
                  value={`VITE_APP_TITLE=Ứng dụng React của tôi
VITE_API_URL=https://api.example.com
VITE_API_KEY=your_api_key_here`}
                  readOnly
                  rows={4}
                  style={{ fontFamily: 'monospace', marginTop: '10px' }}
                />
                <Button
                  icon={copied ? <CheckCircleOutlined /> : <CopyOutlined />}
                  onClick={handleCopy}
                  style={{ marginTop: '10px' }}
                >
                  {copied ? 'Đã sao chép!' : 'Sao Chép Ví Dụ'}
                </Button>
              </div>
            </Space>
          </Card>

          <Card title="Sự Khác Biệt Giữa Các Công Cụ Build">
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div>
                <Title level={5}>Vite</Title>
                <Text code>import.meta.env.VITE_*</Text>
              </div>
              <div>
                <Title level={5}>Create React App</Title>
                <Text code>process.env.REACT_APP_*</Text>
              </div>
              <div>
                <Title level={5}>Webpack</Title>
                <Text code>process.env.*</Text> (cần cấu hình DefinePlugin)
              </div>
            </Space>
          </Card>
        </Space>
      </Card>
    </Content>
  );
}

export default EnvironmentPage;
