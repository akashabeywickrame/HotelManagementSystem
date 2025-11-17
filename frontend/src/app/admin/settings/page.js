'use client';

import React from 'react';
import {
    Form,
    Input,
    Button,
    Typography,
    Card,
    Row,
    Col,
    InputNumber,
    Switch,
    Select,
    message, // Added for success notifications
} from 'antd';

const { Title, Text } = Typography;
const { Option } = Select;

// --- Settings Page Component ---

export default function SettingsPage() {
    const [form] = Form.useForm();

    const onFinish = (values) => {
        console.log('Settings saved:', values);
        message.success('Settings saved successfully!'); // Success message
        // In a real app, you would make an API call to save these settings.
    };

    // Set initial form values (you would fetch these from a DB)
    const initialSettings = {
        hotelName: 'Grand Admin Hotel',
        defaultCurrency: 'USD',
        taxRate: 10,
        maintenanceMode: false,
        adminEmail: 'admin@example.com',
    };

    return (
        <div>
            <Title level={3} style={{ marginBottom: '4px' }}>
                General Settings
            </Title>
            <Text type="secondary" style={{ marginBottom: '24px', display: 'block' }}>
                Configure general hotel and system settings.
            </Text>

            <Row>
                <Col xs={24} lg={16}>
                    <Card>
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={onFinish}
                            initialValues={initialSettings}
                        >
                            <Title level={5}>Hotel Information</Title>
                            <Form.Item
                                name="hotelName"
                                label="Hotel Name"
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please enter the hotel name',
                                    },
                                ]}
                            >
                                <Input />
                            </Form.Item>

                            <Form.Item
                                name="adminEmail"
                                label="Administrator Email"
                                rules={[
                                    {
                                        required: true,
                                        message: 'Please enter an email',
                                        type: 'email',
                                    },
                                ]}
                            >
                                <Input />
                            </Form.Item>

                            <Title level={5} style={{ marginTop: '24px' }}>
                                Financial Settings
                            </Title>
                            <Form.Item
                                name="defaultCurrency"
                                label="Default Currency"
                                rules={[{ required: true }]}
                            >
                                <Select>
                                    <Option value="USD">USD - US Dollar</Option>
                                    <Option value="EUR">EUR - Euro</Option>
                                    <Option value="GBP">GBP - British Pound</Option>
                                </Select>
                            </Form.Item>

                            <Form.Item
                                name="taxRate"
                                label="Tax Rate (%)"
                                rules={[{ required: true }]}
                            >
                                <InputNumber min={0} max={100} style={{ width: '100%' }} />
                            </Form.Item>

                            <Title level={5} style={{ marginTop: '24px' }}>
                                System
                            </Title>
                            <Form.Item
                                name="maintenanceMode"
                                label="Maintenance Mode"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>
                            <Text type="secondary">
                                When enabled, the public-facing site will be temporarily
                                disabled.
                            </Text>

                            <Form.Item style={{ marginTop: '32px' }}>
                                <Button type="primary" htmlType="submit" size="large">
                                    Save Settings
                                </Button>
                            </Form.Item>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </div>
    );
}