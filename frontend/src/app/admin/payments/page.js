'use client';

import React from 'react';
import { Table, Typography, Tag, Space } from 'antd';
import {
    CheckCircleOutlined,
    SyncOutlined,
    CloseCircleOutlined,
} from '@ant-design/icons';

const { Title, Text } = Typography; // Added Text

// --- Mock Data ---
const mockPayments = [
    {
        id: 'p1',
        key: 'p1',
        bookingId: '1',
        guestName: 'John Brown',
        amount: 1200,
        paymentDate: '2023-10-20',
        method: 'Credit Card',
        status: 'Successful',
    },
    {
        id: 'p2',
        key: 'p2',
        bookingId: '2',
        guestName: 'Jim Green',
        amount: 300,
        paymentDate: '2023-11-01',
        method: 'PayPal',
        status: 'Pending',
    },
    {
        id: 'p3',
        key: 'p3',
        bookingId: '3',
        guestName: 'Joe Black',
        amount: 900,
        paymentDate: '2023-10-22',
        method: 'Credit Card',
        status: 'Failed',
    },
    {
        id: 'p4',
        key: 'p4',
        bookingId: '4',
        guestName: 'Sarah Smith',
        amount: 500,
        paymentDate: '2023-11-05',
        method: 'Bank Transfer',
        status: 'Successful',
    },
];

// --- Table Column Definitions ---
const columns = [
    {
        title: 'Booking ID',
        dataIndex: 'bookingId',
        key: 'bookingId',
        render: (id) => `#${id}`,
    },
    {
        title: 'Guest Name',
        dataIndex: 'guestName',
        key: 'guestName',
    },
    {
        title: 'Amount',
        dataIndex: 'amount',
        key: 'amount',
        render: (amount) => `$${amount.toFixed(2)}`,
        sorter: (a, b) => a.amount - b.amount,
    },
    {
        title: 'Payment Date',
        dataIndex: 'paymentDate',
        key: 'paymentDate',
        sorter: (a, b) => new Date(a.paymentDate) - new Date(b.paymentDate),
    },
    {
        title: 'Method',
        dataIndex: 'method',
        key: 'method',
        filters: [
            { text: 'Credit Card', value: 'Credit Card' },
            { text: 'PayPal', value: 'PayPal' },
            { text: 'Bank Transfer', value: 'Bank Transfer' },
        ],
        onFilter: (value, record) => record.method.includes(value),
    },
    {
        title: 'Status',
        dataIndex: 'status',
        key: 'status',
        render: (status) => {
            let color, icon;
            if (status === 'Successful') {
                color = 'green';
                icon = <CheckCircleOutlined />;
            } else if (status === 'Pending') {
                color = 'blue';
                icon = <SyncOutlined spin />;
            } else {
                color = 'red';
                icon = <CloseCircleOutlined />;
            }
            return (
                <Tag color={color} icon={icon} key={status}>
                    {status}
                </Tag>
            );
        },
        filters: [
            { text: 'Successful', value: 'Successful' },
            { text: 'Pending', value: 'Pending' },
            { text: 'Failed', value: 'Failed' },
        ],
        onFilter: (value, record) => record.status.includes(value),
    },
];

// --- Payments Page Component ---

export default function PaymentsPage() {
    return (
        <div>
            <Title level={3} style={{ marginBottom: '4px' }}>
                Payment History
            </Title>
            <Text type="secondary" style={{ marginBottom: '24px', display: 'block' }}>
                Review all financial transactions and payment statuses.
            </Text>

            <Table
                columns={columns}
                dataSource={mockPayments}
                rowKey="id"
                pagination={{ pageSize: 10 }}
            />
        </div>
    );
}