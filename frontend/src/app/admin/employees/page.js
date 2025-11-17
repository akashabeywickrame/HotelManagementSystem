'use client';

import React, { useState } from 'react';
import {
    Table,
    Button,
    Typography,
    Tag,
    Space,
    Modal,
    Form,
    Input,
    Row,
    Col,
    Popconfirm,
    Avatar,
    Select,
    message,
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    UserOutlined,
    SolutionOutlined, // Icon for employees
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

// --- Mock Data ---
const initialMockEmployees = [
    {
        id: 'e1',
        key: 'e1',
        name: 'Jane Doe',
        email: 'jane.doe@example.com',
        phone: '+1 555 123 4567',
        jobTitle: 'Hotel Manager',
        department: 'Management',
        status: 'Active',
    },
    {
        id: 'e2',
        key: 'e2',
        name: 'Mike Ross',
        email: 'mike.ross@example.com',
        phone: '+1 555 987 6543',
        jobTitle: 'Front Desk',
        department: 'Operations',
        status: 'Active',
    },
    {
        id: 'e3',
        key: 'e3',
        name: 'Peter Pan',
        email: 'peter.pan@example.com',
        phone: '+1 555 456 1237',
        jobTitle: 'Housekeeping',
        department: 'Operations',
        status: 'On Leave',
    },
    {
        id: 'e4',
        key: 'e4',
        name: 'Lisa Ray',
        email: 'lisa.ray@example.com',
        phone: '+1 555 789 4561',
        jobTitle: 'Maintenance',
        department: 'Operations',
        status: 'Terminated',
    },
];

// Helper function for status tag colors
const getStatusColor = (status) => {
    switch (status) {
        case 'Active':
            return 'green';
        case 'On Leave':
            return 'blue';
        case 'Terminated':
            return 'red';
        default:
            return 'default';
    }
};

// --- Employees Page Component ---

export default function EmployeesPage() {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();
    const [employees, setEmployees] = useState(initialMockEmployees);
    const [editingRecord, setEditingRecord] = useState(null);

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
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Job Title',
            dataIndex: 'jobTitle',
            key: 'jobTitle',
            sorter: (a, b) => a.jobTitle.localeCompare(b.jobTitle),
        },
        {
            title: 'Department',
            dataIndex: 'department',
            key: 'department',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={getStatusColor(status)} key={status}>
                    {status.toUpperCase()}
                </Tag>
            ),
            filters: [
                { text: 'Active', value: 'Active' },
                { text: 'On Leave', value: 'On Leave' },
                { text: 'Terminated', value: 'Terminated' },
            ],
            onFilter: (value, record) => record.status.includes(value),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (text, record) => (
                <Space size="middle">
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => handleEdit(record)}
                    >
                        Edit
                    </Button>
                    <Popconfirm
                        title="Delete this employee"
                        description="Are you sure you want to delete this employee?"
                        onConfirm={() => handleDelete(record.id)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button type="link" icon={<DeleteOutlined />} danger>
                            Delete
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    // --- Modal & Form Handlers ---

    const showAddModal = () => {
        form.resetFields();
        setEditingRecord(null);
        setIsModalVisible(true);
    };

    const handleEdit = (record) => {
        form.setFieldsValue(record);
        setEditingRecord(record);
        setIsModalVisible(true);
    };

    const handleDelete = (id) => {
        setEmployees(employees.filter((emp) => emp.id !== id));
        message.success('Employee deleted successfully!');
    };

    const handleModalCancel = () => {
        setIsModalVisible(false);
        form.resetFields();
        setEditingRecord(null);
    };

    const handleFormSubmit = (values) => {
        if (editingRecord) {
            // Edit Mode
            setEmployees(
                employees.map((emp) =>
                    emp.id === editingRecord.id ? { ...emp, ...values } : emp
                )
            );
            message.success('Employee updated successfully!');
        } else {
            // Add Mode
            const newEmployee = {
                ...values,
                id: (Math.random() * 10000).toString(),
                key: (Math.random() * 10000).toString(),
            };
            setEmployees([newEmployee, ...employees]);
            message.success('New employee added successfully!');
        }

        setIsModalVisible(false);
        form.resetFields();
        setEditingRecord(null);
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
                        Employee Management
                    </Title>
                    <Text type="secondary" style={{ display: 'block' }}>
                        Add, edit, or remove staff members.
                    </Text>
                </Col>
                <Col>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={showAddModal}
                        size="large"
                    >
                        Add New Employee
                    </Button>
                </Col>
            </Row>

            <Table
                columns={columns}
                dataSource={employees}
                rowKey="id"
                pagination={{ pageSize: 10 }}
            />

            {/* --- Add/Edit Modal --- */}
            <Modal
                title={editingRecord ? 'Edit Employee' : 'Add New Employee'}
                open={isModalVisible}
                onCancel={handleModalCancel}
                onOk={() => form.submit()}
                okText="Save"
                width={600}
                destroyOnHidden
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleFormSubmit}
                    initialValues={{ status: 'Active', department: 'Operations' }}
                >
                    <Form.Item
                        name="name"
                        label="Full Name"
                        rules={[
                            { required: true, message: 'Please enter the employee name' },
                        ]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="email"
                        label="Email Address"
                        rules={[
                            {
                                required: true,
                                message: 'Please enter a valid email',
                                type: 'email',
                            },
                        ]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="phone"
                        label="Phone Number"
                        rules={[
                            { required: true, message: 'Please enter a phone number' },
                        ]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="jobTitle"
                        label="Job Title"
                        rules={[{ required: true, message: 'Please select a job title' }]}
                    >
                        <Select>
                            <Option value="Hotel Manager">Hotel Manager</Option>
                            <Option value="Front Desk">Front Desk</Option>
                            <Option value="Housekeeping">Housekeeping</Option>
                            <Option value="Maintenance">Maintenance</Option>
                            <Option value="Chef">Chef</Option>
                            <Option value="Server">Server</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="department"
                        label="Department"
                        rules={[{ required: true }]}
                    >
                        <Select>
                            <Option value="Management">Management</Option>
                            <Option value="Operations">Operations</Option>
                            <Option value="F&B">Food & Beverage</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="status"
                        label="Status"
                        rules={[{ required: true }]}
                    >
                        <Select>
                            <Option value="Active">Active</Option>
                            <Option value="On Leave">On Leave</Option>
                            <Option value="Terminated">Terminated</Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}