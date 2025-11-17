'use client';

import React from 'react';
import { Card, Col, Row, Statistic, Typography, Table, Tag } from 'antd';
import {
    ArrowUpOutlined,
    ArrowDownOutlined,
    TeamOutlined,
    CalendarOutlined,
    DollarCircleOutlined,
} from '@ant-design/icons';

// Chart imports removed for preview compatibility
// In your real project, keep:
// import { Line, Bar, Pie } from '@ant-design/charts';

const { Title, Text } = Typography;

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

/**
 * This is the main dashboard page.
 * It displays key statistics and charts.
 */
export default function DashboardPage() {
    // --- Chart Data ---
    // Data definitions remain the same...

    // 1. Revenue (Last 7 Days) - Line Chart
    const revenueData = [
        { day: 'Mon', value: 300 },
        { day: 'Tue', value: 450 },
        { day: 'Wed', value: 620 },
        { day: 'Thu', value: 800 },
        { day: 'Fri', value: 710 },
        { day: 'Sat', value: 950 },
        { day: 'Sun', value: 1100 },
    ];
    const revenueConfig = {
        data: revenueData,
        xField: 'day',
        yField: 'value',
        point: { size: 5, shape: 'diamond' },
    };

    // 2. Income vs. Expense - Grouped Bar Chart
    const incomeExpenseData = [
        { month: 'Jan', value: 12000, type: 'Income' },
        { month: 'Jan', value: 7000, type: 'Expense' },
        { month: 'Feb', value: 14000, type: 'Income' },
        { month: 'Feb', value: 7500, type: 'Expense' },
        { month: 'Mar', value: 11000, type: 'Income' },
        { month: 'Mar', value: 8000, type: 'Expense' },
        { month: 'Apr', value: 17000, type: 'Income' },
        { month: 'Apr', value: 9000, type: 'Expense' },
    ];
    const incomeExpenseConfig = {
        data: incomeExpenseData,
        isGroup: true,
        xField: 'month',
        yField: 'value',
        seriesField: 'type',
        color: ['#3f8600', '#cf1322'],
        marginRatio: 0.1,
    };

    // 3. Room Type Distribution - Pie Chart
    const roomTypeData = [
        { type: 'Standard Room', value: 45 },
        { type: 'Deluxe Suite', value: 25 },
        { type: 'Family Room', value: 20 },
        { type: 'Other', value: 10 },
    ];
    const roomTypeConfig = {
        appendPadding: 10,
        data: roomTypeData,
        angleField: 'value',
        colorField: 'type',
        radius: 0.8,
        label: {
            type: 'inner',
            offset: '-30%',
            content: ({ percent }) => `${(percent * 100).toFixed(0)}%`,
            style: {
                fontSize: 14,
                textAlign: 'center',
            },
        },
        interactions: [{ type: 'element-active' }],
    };

    // --- Recent Bookings Table ---
    const recentBookingsData = [
        {
            id: '5',
            guestName: 'Emily Davis',
            roomType: 'Deluxe Suite',
            checkInDate: '2023-11-12',
            status: 'Confirmed',
        },
        {
            id: '6',
            guestName: 'Michael Wilson',
            roomType: 'Standard Room',
            checkInDate: '2023-11-12',
            status: 'Pending',
        },
        {
            id: '7',
            guestName: 'Jessica Brown',
            roomType: 'Family Room',
            checkInDate: '2023-11-11',
            status: 'Confirmed',
        },
    ];
    const recentBookingsColumns = [
        {
            title: 'Guest',
            dataIndex: 'guestName',
            key: 'guestName',
        },
        {
            title: 'Check-in',
            dataIndex: 'checkInDate',
            key: 'checkInDate',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={getStatusColor(status)}>{status.toUpperCase()}</Tag>
            ),
        },
    ];

    // --- Render ---
    return (
        <div>
            {/* --- Welcome Message --- */}
            <Title level={3} style={{ marginBottom: 0 }}>
                Welcome back, Admin!
            </Title>
            <Text type="secondary" style={{ marginBottom: '24px', display: 'block' }}>
                Here's your hotel's performance overview.
            </Text>

            {/* --- Statistic Cards --- */}
            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} lg={6}>
                    <Card variant={false}>
                        <Statistic
                            title="Total Revenue"
                            value={112893}
                            precision={2}
                            prefix={<DollarCircleOutlined style={{ color: '#3f8600' }} />}
                            suffix="USD"
                        />
                        <Statistic
                            value={11.28}
                            precision={2}
                            valueStyle={{ color: '#3f8600', fontSize: '14px' }}
                            prefix={<ArrowUpOutlined />}
                            suffix="% vs last month"
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false}>
                        <Statistic
                            title="Total Bookings"
                            value={234}
                            prefix={<CalendarOutlined style={{ color: '#1890ff' }} />}
                        />
                        <Statistic
                            value={5.1}
                            precision={1}
                            valueStyle={{ color: '#3f8600', fontSize: '14px' }}
                            prefix={<ArrowUpOutlined />}
                            suffix="% vs last week"
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false}>
                        <Statistic
                            title="New Guests"
                            value={89}
                            prefix={<TeamOutlined style={{ color: '#eb2f96' }} />}
                        />
                        <Statistic
                            value={2.3}
                            precision={1}
                            valueStyle={{ color: '#cf1322', fontSize: '14px' }}
                            prefix={<ArrowDownOutlined />}
                            suffix="% vs yesterday"
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false}>
                        <Statistic
                            title="Occupancy Rate"
                            value={78.5}
                            precision={1}
                            suffix="%"
                        />
                        <Statistic
                            value={1.5}
                            precision={1}
                            valueStyle={{ color: '#3f8600', fontSize: '14px' }}
                            prefix={<ArrowUpOutlined />}
                            suffix="% vs last month"
                        />
                    </Card>
                </Col>
            </Row>

            {/* --- Main Charts Row --- */}
            <Row gutter={[24, 24]} style={{ marginTop: '24px' }}>
                {/* Income vs. Expense Chart */}
                <Col xs={24} lg={16}>
                    <Card title="Income vs. Expense">
                        {/* <Bar {...incomeExpenseConfig} height={300} /> */}
                        <div style={{ height: 300, display: 'grid', placeItems: 'center', color: '#aaa' }}>
                            Income vs. Expense Chart Placeholder
                        </div>
                    </Card>
                </Col>

                {/* Room Type Distribution Chart */}
                <Col xs={24} lg={8}>
                    <Card title="Room Type Distribution">
                        {/* <Pie {...roomTypeConfig} height={300} /> */}
                        <div style={{ height: 300, display: 'grid', placeItems: 'center', color: '#aaa' }}>
                            Room Type Distribution Placeholder
                        </div>
                    </Card>
                </Col>
            </Row>

            {/* --- Secondary Row --- */}
            <Row gutter={[24, 24]} style={{ marginTop: '24px' }}>
                {/* Revenue (Last 7 Days) Chart */}
                <Col xs={24} lg={12}>
                    <Card title="Revenue (Last 7 Days)">
                        {/* <Line {...revenueConfig} height={300} /> */}
                        <div style={{ height: 300, display: 'grid', placeItems: 'center', color: '#aaa' }}>
                            Revenue (Last 7 Days) Placeholder
                        </div>
                    </Card>
                </Col>

                {/* Recent Bookings Table */}
                <Col xs={24} lg={12}>
                    <Card title="Recent Bookings">
                        <Table
                            columns={recentBookingsColumns}
                            dataSource={recentBookingsData}
                            rowKey="id"
                            pagination={false}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
}