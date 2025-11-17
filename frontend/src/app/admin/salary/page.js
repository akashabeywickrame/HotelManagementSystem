'use client';

import React, { useState } from 'react';
import {
    Table,
    Button,
    Typography,
    Space,
    Modal,
    Form,
    Row,
    Col,
    InputNumber,
    DatePicker,
    Avatar,
    Select,
    message,
} from 'antd';
import {
    AccountBookOutlined,
    DollarCircleOutlined,
    UserOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { Option } = Select;

// --- Mock Data ---
const initialMockSalaryData = [
    {
        id: 'e1',
        key: 'e1',
        name: 'Jane Doe',
        jobTitle: 'Hotel Manager',
        baseSalary: 80000,
        payFrequency: 'Monthly',
        lastPaymentDate: '2023-10-31',
    },
    {
        id: 'e2',
        key: 'e2',
        name: 'Mike Ross',
        jobTitle: 'Front Desk',
        baseSalary: 45000,
        payFrequency: 'Bi-Weekly',
        lastPaymentDate: '2023-11-03',
    },
    {
        id: 'e3',
        key: 'e3',
        name: 'Peter Pan',
        jobTitle: 'Housekeeping',
        baseSalary: 38000,
        payFrequency: 'Weekly',
        lastPaymentDate: '2023-11-06',
    },
    {
        id: 'e4',
        key: 'e4',
        name: 'Lisa Ray',
        jobTitle: 'Maintenance',
        baseSalary: 52000,
        payFrequency: 'Monthly',
        lastPaymentDate: '2023-10-31',
    },
];

// --- Salary Page Component ---

export default function SalaryPage() {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();
    const [salaryData, setSalaryData] = useState(initialMockSalaryData);
    const [loggingPaymentFor, setLoggingPaymentFor] = useState(null); // Tracks {id, name, baseSalary, payFrequency}

    // --- Table Column Definitions ---

    const columns = [
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            render: (name) => (
                <Space>
                    <Avatar icon={<UserOutlined />} />
                    {name}
                </Space>
            ),
            sorter: (a, b) => a.name.localeCompare(b.name),
        },
        {
            title: 'Job Title',
            dataIndex: 'jobTitle',
            key: 'jobTitle',
        },
        {
            title: 'Base Salary (Annual)',
            dataIndex: 'baseSalary',
            key: 'baseSalary',
            render: (salary) => `$${salary.toLocaleString()}`,
            sorter: (a, b) => a.baseSalary - b.baseSalary,
        },
        {
            title: 'Pay Frequency',
            dataIndex: 'payFrequency',
            key: 'payFrequency',
        },
        {
            title: 'Last Payment Date',
            dataIndex: 'lastPaymentDate',
            key: 'lastPaymentDate',
            sorter: (a, b) => new Date(a.lastPaymentDate) - new Date(b.lastPaymentDate),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (text, record) => (
                <Space size="middle">
                    <Button
                        type="primary"
                        icon={<DollarCircleOutlined />}
                        onClick={() => showLogPaymentModal(record)}
                    >
                        Log Payment
                    </Button>
                </Space>
            ),
        },
    ];

    // --- Modal & Form Handlers ---

    const getCalculatedAmount = (frequency, baseSalary) => {
        switch (frequency) {
            case 'Monthly':
                return (baseSalary / 12).toFixed(2);
            case 'Bi-Weekly':
                return (baseSalary / 26).toFixed(2);
            case 'Weekly':
                return (baseSalary / 52).toFixed(2);
            default:
                return 0;
        }
    };

    const showLogPaymentModal = (record) => {
        setLoggingPaymentFor(record);
        const calculatedAmount = getCalculatedAmount(record.payFrequency, record.baseSalary);

        form.setFieldsValue({
            paymentDate: dayjs(), // Default to today
            paymentAmount: calculatedAmount,
            bonus: 0,
        });
        setIsModalVisible(true);
    };

    const handleModalCancel = () => {
        setIsModalVisible(false);
        form.resetFields();
        setLoggingPaymentFor(null);
    };

    const handleFormSubmit = (values) => {
        // In a real app, you would send this payment log to your API.
        // For now, we just update the 'lastPaymentDate' in the table.

        const { paymentDate } = values;

        setSalaryData(
            salaryData.map((emp) =>
                emp.id === loggingPaymentFor.id
                    ? { ...emp, lastPaymentDate: paymentDate.format('YYYY-MM-DD') }
                    : emp
            )
        );

        message.success(`Payment logged for ${loggingPaymentFor.name}!`);
        setIsModalVisible(false);
        form.resetFields();
        setLoggingPaymentFor(null);
    };

    // --- Render ---

    return (
        <div>
            <Row
                justify="space-between"
                align="middle"
                style={{ marginBottom: '24px' }}
            >
                <Col>
                    <Title level={3} style={{ margin: 0 }}>
                        Salary Management
                    </Title>
                    <Text type="secondary" style={{ display: 'block' }}>
                        View employee salaries and log payments.
                    </Text>
                </Col>
                <Col>
                    {/* We can add a "Run Payroll" button here later if needed */}
                </Col>
            </Row>

            <Table
                columns={columns}
                dataSource={salaryData}
                rowKey="id"
                pagination={{ pageSize: 10 }}
            />

            {/* --- Log Payment Modal --- */}
            <Modal
                title={
                    <Space>
                        <AccountBookOutlined />
                        Log Payment for {loggingPaymentFor?.name}
                    </Space>
                }
                open={isModalVisible}
                onCancel={handleModalCancel}
                onOk={() => form.submit()}
                okText="Log Payment"
                width={600}
                destroyOnHidden
            >
                <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
                    <Text>
                        Base Salary: ${loggingPaymentFor?.baseSalary.toLocaleString()} / year
                        ({loggingPaymentFor?.payFrequency})
                    </Text>

                    <Form.Item
                        name="paymentAmount"
                        label="Payment Amount"
                        rules={[{ required: true, message: 'Please enter the amount' }]}
                        style={{ marginTop: '16px' }}
                    >
                        <InputNumber
                            min={0}
                            prefix="$"
                            style={{ width: '100%' }}
                        />
                    </Form.Item>

                    <Form.Item
                        name="bonus"
                        label="Bonus (Optional)"
                    >
                        <InputNumber
                            min={0}
                            prefix="$"
                            style={{ width: '100%' }}
                        />
                    </Form.Item>

                    <Form.Item
                        name="paymentDate"
                        label="Payment Date"
                        rules={[{ required: true, message: 'Please select a date' }]}
                    >
                        <DatePicker style={{ width: '100%' }} />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}