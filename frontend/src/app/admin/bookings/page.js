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
    Select,
    DatePicker,
    Row,
    Col,
    message, // Added for success notifications
} from 'antd';
import {
    PlusOutlined,
    EyeOutlined,
    EditOutlined,
} from '@ant-design/icons';
// Import dayjs for handling dates in the form
import dayjs from 'dayjs';
const { Title, Text } = Typography; // Added Text
const { Option } = Select;
const { RangePicker } = DatePicker;

// --- Mock Data ---
// This is the *initial* data. We will move it into state.
const initialMockBookings = [
    {
        id: '1',
        key: '1',
        guestName: 'John Brown',
        roomType: 'Deluxe Suite',
        checkInDate: '2023-10-20',
        checkOutDate: '2023-10-25',
        status: 'Confirmed',
        totalPrice: 1200,
    },
    {
        id: '2',
        key: '2',
        guestName: 'Jim Green',
        roomType: 'Standard Room',
        checkInDate: '2023-11-01',
        checkOutDate: '2023-11-03',
        status: 'Pending',
        totalPrice: 300,
    },
    {
        id: '3',
        key: '3',
        guestName: 'Joe Black',
        roomType: 'Family Room',
        checkInDate: '2023-10-22',
        checkOutDate: '2023-10-28',
        status: 'Cancelled',
        totalPrice: 900,
    },
    {
        id: '4',
        key: '4',
        guestName: 'Sarah Smith',
        roomType: 'Standard Room',
        checkInDate: '2023-11-05',
        checkOutDate: '2023-11-10',
        status: 'Confirmed',
        totalPrice: 500,
    },
];

// Helper function for status tag colors
const getStatusColor = (status) => {
    switch (status) {
        case 'Confirmed':
            return 'green';
        case 'Pending':
            return 'blue';
        case 'Cancelled':
            return 'red';
        default:
            return 'default';
    }
};

// --- Bookings Page Component ---

export default function BookingsPage() {
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm(); // Ant Design Form instance

    // --- State for Bookings and Editing ---
    // Move mock data into state so we can modify it
    const [bookings, setBookings] = useState(initialMockBookings);
    // State to track the record being edited
    const [editingRecord, setEditingRecord] = useState(null);

    // --- Table Column Definitions ---

    const columns = [
        {
            title: 'Guest Name',
            dataIndex: 'guestName',
            key: 'guestName',
            sorter: (a, b) => a.guestName.localeCompare(b.guestName),
        },
        {
            title: 'Room Type',
            dataIndex: 'roomType',
            key: 'roomType',
            filters: [
                { text: 'Deluxe Suite', value: 'Deluxe Suite' },
                { text: 'Standard Room', value: 'Standard Room' },
                { text: 'Family Room', value: 'Family Room' },
            ],
            onFilter: (value, record) => record.roomType.includes(value),
        },
        {
            title: 'Check-in',
            dataIndex: 'checkInDate',
            key: 'checkInDate',
            sorter: (a, b) => new Date(a.checkInDate) - new Date(b.checkInDate),
        },
        {
            title: 'Check-out',
            dataIndex: 'checkOutDate',
            key: 'checkOutDate',
            sorter: (a, b) => new Date(a.checkOutDate) - new Date(b.checkOutDate),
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
                { text: 'Confirmed', value: 'Confirmed' },
                { text: 'Pending', value: 'Pending' },
                { text: 'Cancelled', value: 'Cancelled' },
            ],
            onFilter: (value, record) => record.status.includes(value),
        },
        {
            title: 'Total Price',
            dataIndex: 'totalPrice',
            key: 'totalPrice',
            render: (price) => `$${price.toFixed(2)}`,
            sorter: (a, b) => a.totalPrice - b.totalPrice,
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (text, record) => (
                <Space size="middle">
                    <Button
                        type="link"
                        icon={<EyeOutlined />}
                        onClick={() => console.log('View', record.id)}
                    >
                        {/* View */}
                    </Button>
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => handleEdit(record)} // Updated onClick handler
                    >
                        {/* Edit */}
                    </Button>
                </Space>
            ),
        },
    ];

    // --- Modal & Form Handlers ---

    const showAddModal = () => {
        form.resetFields(); // Clear form fields
        setEditingRecord(null); // Ensure we are in "add" mode
        setIsModalVisible(true);
    };

    const handleEdit = (record) => {
        // Set the form fields with the data from the record
        form.setFieldsValue({
            ...record,
            // Convert date strings back to dayjs objects for RangePicker
            dates: [dayjs(record.checkInDate), dayjs(record.checkOutDate)],
        });
        setEditingRecord(record); // Set the record being edited
        setIsModalVisible(true); // Open the modal
    };

    const handleModalCancel = () => {
        setIsModalVisible(false);
        form.resetFields();
        setEditingRecord(null); // Clear editing state
    };

    const handleFormSubmit = (values) => {
        // Convert date objects to strings
        const bookingData = {
            ...values,
            checkInDate: values.dates[0].format('YYYY-MM-DD'),
            checkOutDate: values.dates[1].format('YYYY-MM-DD'),
        };
        delete bookingData.dates; // Remove the 'dates' array

        if (editingRecord) {
            // --- Edit Mode ---
            // Find and update the booking in the state
            setBookings(
                bookings.map((b) =>
                    b.id === editingRecord.id ? { ...b, ...bookingData } : b
                )
            );
            message.success('Booking updated successfully!'); // Success message
        } else {
            // --- Add Mode ---
            // Create a new booking with a mock ID
            const newBooking = {
                ...bookingData,
                id: (Math.random() * 10000).toString(),
                key: (Math.random() * 10000).toString(),
            };
            // Add the new booking to the start of the list
            setBookings([newBooking, ...bookings]);
            message.success('New booking added successfully!'); // Success message
        }

        setIsModalVisible(false);
        form.resetFields();
        setEditingRecord(null); // Clear editing state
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
                        Manage Bookings
                    </Title>
                    <Text type="secondary" style={{ display: 'block' }}>
                        Add, edit, or view all hotel bookings.
                    </Text>
                </Col>
                <Col>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={showAddModal}
                        size="large" // Made the button larger
                    >
                        Add New Booking
                    </Button>
                </Col>
            </Row>

            <Table
                columns={columns}
                dataSource={bookings} // Use the state variable here
                rowKey="id"
                pagination={{ pageSize: 10 }}
            />

            {/* --- Add/Edit Modal --- */}
            <Modal
                title={editingRecord ? 'Edit Booking' : 'Add New Booking'} // Dynamic title
                open={isModalVisible}
                onCancel={handleModalCancel}
                onOk={() => form.submit()} // Trigger form submission
                okText="Save"
                width={600}
                destroyOnHidden // Reset form fields when modal is closed
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleFormSubmit}
                    initialValues={{ status: 'Pending' }}
                >
                    <Form.Item
                        name="guestName"
                        label="Guest Name"
                        rules={[{ required: true, message: 'Please enter the guest name' }]}
                    >
                        <Input />
                    </Form.Item>

                    <Form.Item
                        name="roomType"
                        label="Room Type"
                        rules={[{ required: true, message: 'Please select a room type' }]}
                    >
                        <Select>
                            <Option value="Standard Room">Standard Room</Option>
                            <Option value="Deluxe Suite">Deluxe Suite</Option>
                            <Option value="Family Room">Family Room</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="dates"
                        label="Check-in / Check-out"
                        rules={[{ required: true, message: 'Please select the dates' }]}
                    >
                        <RangePicker style={{ width: '100%' }} />
                    </Form.Item>

                    <Form.Item
                        name="status"
                        label="Status"
                        rules={[{ required: true }]}
                    >
                        <Select>
                            <Option value="Pending">Pending</Option>
                            <Option value="Confirmed">Confirmed</Option>
                            <Option value="Cancelled">Cancelled</Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        name="totalPrice"
                        label="Total Price"
                        rules={[
                            { required: true, message: 'Please enter the total price' },
                        ]}
                    >
                        <Input type="number" prefix="$" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}