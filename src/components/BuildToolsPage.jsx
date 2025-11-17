import { useState, useMemo } from 'react';
import { Layout, Typography, Card, Tabs, Table, Tag, Space, Divider, Row, Col } from 'antd';
import { ThunderboltOutlined, RocketOutlined, SettingOutlined } from '@ant-design/icons';

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

function BuildToolsPage() {
  const [selectedTool, setSelectedTool] = useState('vite');

  const toolsData = [
    {
      key: 'vite',
      name: 'Vite',
      icon: <ThunderboltOutlined style={{ fontSize: '32px', color: '#646cff' }} />,
      speed: 'Rất Nhanh',
      config: 'Tối Thiểu',
      bundle: 'ESM',
      hmr: 'Tức Thì',
      description: 'Công cụ frontend thế hệ mới với HMR cực nhanh',
      pros: [
        'Dev server cực nhanh',
        'HMR tức thì',
        'Build production được tối ưu',
        'Trải nghiệm developer tuyệt vời',
        'Hỗ trợ ESM native'
      ],
      cons: [
        'Công cụ mới, hệ sinh thái ít hơn',
        'Một số plugin có thể không có sẵn'
      ],
      useCase: 'Dự án React hiện đại, ứng dụng mới'
    },
    {
      key: 'cra',
      name: 'Create React App',
      icon: <RocketOutlined style={{ fontSize: '32px', color: '#61dafb' }} />,
      speed: 'Trung Bình',
      config: 'Không Cần Config',
      bundle: 'Webpack',
      hmr: 'Nhanh',
      description: 'Công cụ scaffolding React chính thức với zero configuration',
      pros: [
        'Không cần cấu hình',
        'Cộng đồng và hệ sinh thái lớn',
        'Tài liệu tốt',
        'Dễ bắt đầu',
        'Nhiều tutorial có sẵn'
      ],
      cons: [
        'Dev server chậm hơn',
        'Khó tùy chỉnh',
        'Bundle size lớn hơn',
        'Không còn được maintain tích cực'
      ],
      useCase: 'Học React, prototype nhanh'
    },
    {
      key: 'webpack',
      name: 'Webpack',
      icon: <SettingOutlined style={{ fontSize: '32px', color: '#8dd6f9' }} />,
      speed: 'Chậm',
      config: 'Phức Tạp',
      bundle: 'Webpack',
      hmr: 'Trung Bình',
      description: 'Module bundler mạnh mẽ và có thể cấu hình cao',
      pros: [
        'Có thể cấu hình cao',
        'Hệ sinh thái trưởng thành',
        'Nhiều plugin có sẵn',
        'Code splitting',
        'Tree shaking'
      ],
      cons: [
        'Cấu hình phức tạp',
        'Thời gian build chậm',
        'Đường cong học tập dốc',
        'Cần setup nhiều hơn'
      ],
      useCase: 'Dự án phức tạp, yêu cầu tùy chỉnh'
    }
  ];

  const comparisonColumns = [
    {
      title: 'Tính Năng',
      dataIndex: 'feature',
      key: 'feature'
    },
    {
      title: 'Vite',
      dataIndex: 'vite',
      key: 'vite',
      render: (text) => <Tag color="blue">{text}</Tag>
    },
    {
      title: 'CRA',
      dataIndex: 'cra',
      key: 'cra',
      render: (text) => <Tag color="cyan">{text}</Tag>
    },
    {
      title: 'Webpack',
      dataIndex: 'webpack',
      key: 'webpack',
      render: (text) => <Tag color="geekblue">{text}</Tag>
    }
  ];

  const comparisonData = [
    {
      key: '1',
      feature: 'Tốc Độ Dev Server',
      vite: 'Rất Nhanh',
      cra: 'Trung Bình',
      webpack: 'Chậm'
    },
    {
      key: '2',
      feature: 'Tốc Độ HMR',
      vite: 'Tức Thì',
      cra: 'Nhanh',
      webpack: 'Trung Bình'
    },
    {
      key: '3',
      feature: 'Cấu Hình',
      vite: 'Tối Thiểu',
      cra: 'Không Cần',
      webpack: 'Phức Tạp'
    },
    {
      key: '4',
      feature: 'Độ Khó Học',
      vite: 'Dễ',
      cra: 'Rất Dễ',
      webpack: 'Khó'
    },
    {
      key: '5',
      feature: 'Build Production',
      vite: 'Tối Ưu',
      cra: 'Tốt',
      webpack: 'Xuất Sắc'
    }
  ];

  const currentTool = useMemo(() => toolsData.find(tool => tool.key === selectedTool), [selectedTool]);

  return (
    <Content style={{ padding: '40px', minHeight: '100vh', background: '#f0f2f5' }}>
      <Card style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <Title level={2} style={{ marginBottom: '10px' }}>
          So Sánh Công Cụ Build
        </Title>
        <Paragraph style={{ fontSize: '16px', color: '#666' }}>
          So sánh Vite, Create React App và Webpack cho dự án React của bạn
        </Paragraph>

        <Divider />

        <Tabs
          activeKey={selectedTool}
          onChange={setSelectedTool}
          items={toolsData.map(tool => ({
            key: tool.key,
            label: (
              <Space>
                {tool.icon}
                <span>{tool.name}</span>
              </Space>
            ),
            children: (
              <div>
                <Row gutter={[24, 24]}>
                  <Col xs={24} lg={12}>
                    <Card title="Tổng Quan" style={{ height: '100%' }}>
                      <Space direction="vertical" size="large" style={{ width: '100%' }}>
                        <div>
                          <Text strong>Mô tả: </Text>
                          <Paragraph>{tool.description}</Paragraph>
                        </div>
                        <div>
                          <Text strong>Trường Hợp Sử Dụng Tốt Nhất: </Text>
                          <Tag color="purple">{tool.useCase}</Tag>
                        </div>
                        <div>
                          <Text strong>Tốc Độ: </Text>
                          <Tag>{tool.speed}</Tag>
                        </div>
                        <div>
                          <Text strong>Cấu Hình: </Text>
                          <Tag>{tool.config}</Tag>
                        </div>
                      </Space>
                    </Card>
                  </Col>
                  <Col xs={24} lg={12}>
                    <Card title="Ưu & Nhược Điểm" style={{ height: '100%' }}>
                      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                        <div>
                          <Title level={5}>Ưu điểm:</Title>
                          <ul>
                            {tool.pros.map((pro, index) => (
                              <li key={index}>{pro}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <Title level={5}>Nhược điểm:</Title>
                          <ul>
                            {tool.cons.map((con, index) => (
                              <li key={index}>{con}</li>
                            ))}
                          </ul>
                        </div>
                      </Space>
                    </Card>
                  </Col>
                </Row>
              </div>
            )
          }))}
        />

        <Divider />

        <Card title="Bảng So Sánh Nhanh" style={{ marginTop: '24px' }}>
          <Table
            columns={comparisonColumns}
            dataSource={comparisonData}
            pagination={false}
            size="middle"
          />
        </Card>
      </Card>
    </Content>
  );
}

export default BuildToolsPage;
