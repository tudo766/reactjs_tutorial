import { useState } from 'react';
import { Layout, Typography, Card, Steps, Space, Divider, Tag, Alert, Button } from 'antd';
import { RocketOutlined, CheckCircleOutlined, LoadingOutlined } from '@ant-design/icons';

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

function ProductionPage() {
  const [currentStep, setCurrentStep] = useState(0);

  const buildSteps = [
    {
      title: 'Tối Ưu Code',
      description: 'Minify, tree-shake và tối ưu code của bạn',
      content: (
        <div>
          <Title level={4}>Tối Ưu Code</Title>
          <ul>
            <li>Loại bỏ code không sử dụng (tree shaking)</li>
            <li>Minify JavaScript và CSS</li>
            <li>Nén assets</li>
            <li>Loại bỏ các câu lệnh console.log</li>
            <li>Tối ưu hình ảnh và fonts</li>
          </ul>
        </div>
      )
    },
    {
      title: 'Build Production Bundle',
      description: 'Tạo build production được tối ưu',
      content: (
        <div>
          <Title level={4}>Lệnh Build</Title>
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            <div>
              <Text strong>Vite:</Text>
              <pre style={{ marginTop: '5px', padding: '12px', background: '#f5f5f5', borderRadius: '4px' }}>
                <code>npm run build</code>
              </pre>
            </div>
            <div>
              <Text strong>Create React App:</Text>
              <pre style={{ marginTop: '5px', padding: '12px', background: '#f5f5f5', borderRadius: '4px' }}>
                <code>npm run build</code>
              </pre>
            </div>
            <div>
              <Text strong>Webpack:</Text>
              <pre style={{ marginTop: '5px', padding: '12px', background: '#f5f5f5', borderRadius: '4px' }}>
                <code>npm run build</code>
              </pre>
            </div>
          </Space>
        </div>
      )
    },
    {
      title: 'Deploy',
      description: 'Deploy lên platform hosting',
      content: (
        <div>
          <Title level={4}>Tùy Chọn Deploy</Title>
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            <Card size="small" title="Static Hosting">
              <ul>
                <li>Vercel - Deploy không cần config</li>
                <li>Netlify - Continuous deployment</li>
                <li>GitHub Pages - Hosting miễn phí</li>
                <li>Cloudflare Pages - CDN nhanh</li>
              </ul>
            </Card>
            <Card size="small" title="Traditional Hosting">
              <ul>
                <li>Upload thư mục dist/ hoặc build/</li>
                <li>Cấu hình web server (Nginx, Apache)</li>
                <li>Thiết lập SSL certificate</li>
                <li>Cấu hình routing cho SPA</li>
              </ul>
            </Card>
          </Space>
        </div>
      )
    }
  ];

  return (
    <Content style={{ padding: '40px', minHeight: '100vh', background: '#f0f2f5' }}>
      <Card style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <Title level={2} style={{ marginBottom: '10px' }}>
          Build Production & Triển Khai
        </Title>
        <Paragraph style={{ fontSize: '16px', color: '#666' }}>
          Tìm hiểu về build và triển khai ứng dụng React cho production
        </Paragraph>

        <Divider />

        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Card title="Quy Trình Build Production">
            <Steps
              current={currentStep}
              onChange={setCurrentStep}
              items={buildSteps.map((step, index) => ({
                title: step.title,
                description: step.description,
                icon: index === currentStep ? <LoadingOutlined /> : <CheckCircleOutlined />
              }))}
            />
            <div style={{ marginTop: '30px', padding: '20px', background: '#fafafa', borderRadius: '8px' }}>
              {buildSteps[currentStep].content}
            </div>
            <div style={{ marginTop: '20px', textAlign: 'right' }}>
              {currentStep > 0 && (
                <Button onClick={() => setCurrentStep(currentStep - 1)} style={{ marginRight: '10px' }}>
                  Trước
                </Button>
              )}
              {currentStep < buildSteps.length - 1 && (
                <Button type="primary" onClick={() => setCurrentStep(currentStep + 1)}>
                  Tiếp
                </Button>
              )}
            </div>
          </Card>
        </Space>
      </Card>
    </Content>
  );
}

export default ProductionPage;
