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
    Select, // Added Select
    message, // Added for success notifications
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    UserOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography; // Added Text
const { Option } = Select; // Added Option from Select

// --- Mock Data ---
const initialMockGuests = [
    {
        id: 'g1',
        key: 'g1',
        name: 'John Brown',
        email: 'john.brown@example.com',
        phone: '+1 123 456 7890',
        totalBookings: 3,
        status: 'Active',
    },
    {
        id: 'g2',
        key: 'g2',
        name: 'Jim Green',
        email: 'jim.green@example.com',
        phone: '+1 234 567 8901',
        totalBookings: 1,
        status: 'New',
    },
    {
        id: 'g3',
        key: 'g3',
        name: 'Joe Black',
        email: 'joe.black@example.com',
        phone: '+1 345 678 9012',
        totalBookings: 5,
        status: 'VIP',
    },
    {
        id: 'g4',
        key: 'g4',
        name: 'Sarah Smith',
        email: 'sarah.smith@example.com',
        phone: '+1 456 789 0123',
        totalBookings: 0,
        status: 'Blocked',
    },
];

// Helper function for status tag colors
const getStatusColor = (status) => {
    switch (status) {
        case 'VIP':
            return 'gold';
        case 'Active':
            return 'green';
        case 'New':
            return 'blue';
        case 'Blocked':
            return 'red';
        default:
            return 'default';
    }
};

// --- Guests Page Component ---

export default function GuestsPage() {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();
    const [guests, setGuests] = useState(initialMockGuests);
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
            title: 'Phone',
            dataIndex: 'phone',
            key: 'phone',
        },
        {
            title: 'Total Bookings',
            dataIndex: 'totalBookings',
            key: 'totalBookings',
            sorter: (a, b) => a.totalBookings - b.totalBookings,
            align: 'center',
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
                { text: 'VIP', value: 'VIP' },
                { text: 'Active', value: 'Active' },
                { text: 'New', value: 'New' },
                { text: 'Blocked', value: 'Blocked' },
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
                        title="Delete this guest"
                        description="Are you sure you want to delete this guest?"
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
        setGuests(guests.filter((guest) => guest.id !== id));
        message.success('Guest deleted successfully!'); // Success message
    };

    const handleModalCancel = () => {
        setIsModalVisible(false);
        form.resetFields();
        setEditingRecord(null);
    };

    const handleFormSubmit = (values) => {
        if (editingRecord) {
            // Edit Mode
            setGuests(
                guests.map((guest) =>
                    guest.id === editingRecord.id ? { ...guest, ...values } : guest
                )
            );
            message.success('Guest updated successfully!'); // Success message
        } else {
            // Add Mode
            const newGuest = {
                ...values,
                id: (Math.random() * 10000).toString(),
                key: (Math.random() * 10000).toString(),
                totalBookings: 0, // Default new guest
                status: 'New', // Default new guest
            };
            setGuests([newGuest, ...guests]);
            message.success('New guest added successfully!'); // Success message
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
                        Manage Guests
                    </Title>
                    <Text type="secondary" style={{ display: 'block' }}>
                        View, add, or edit guest information.
                    </Text>
                </Col>
                <Col>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={showAddModal}
                        size="large"
                    >
                        Add New Guest
                    </Button>
                </Col>
            </Row>

            <Table
                columns={columns}
                dataSource={guests}
                rowKey="id"
                pagination={{ pageSize: 10 }}
            />

            {/* --- Add/Edit Modal --- */}
            <Modal
                title={editingRecord ? 'Edit Guest' : 'Add New Guest'}
                open={isModalVisible}
                onCancel={handleModalCancel}
                onOk={() => form.submit()}
                okText="Save"
                width={600}
                destroyOnClose
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleFormSubmit}
                    initialValues={{ status: 'Active' }}
                >
                    <Form.Item
                        name="name"
                        label="Full Name"
                        rules={[
                            { required: true, message: 'Please enter the guest name' },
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
                        name="status"
                        label="Status"
                        rules={[{ required: true }]}
                    >
                        <Select>
                            <Option value="New">New</Option>
                            <Option value="Active">Active</Option>
                            <Option value="VIP">VIP</Option>
                            <Option value="Blocked">Blocked</Option>
                        </Select>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}