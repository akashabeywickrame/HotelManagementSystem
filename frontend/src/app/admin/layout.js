'use client';

import React, { useState } from 'react';
// --- FIX 1: Next.js imports commented out for preview compatibility ---
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    AppstoreOutlined,
    TeamOutlined,
    ShopOutlined,
    CalendarOutlined,
    DollarCircleOutlined,
    SettingOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    UserOutlined,
    LogoutOutlined,
    SolutionOutlined, // <-- ADDED
    AccountBookOutlined, // <-- ADDED
} from '@ant-design/icons';
import {
    Layout,
    Menu,
    Button,
    theme,
    ConfigProvider,
    Avatar,
    Dropdown,
    Space,
} from 'antd';

const { Header, Sider, Content, Footer } = Layout;

// Helper function to create menu items
function getItem(label, key, icon, children) {
    return {
        key,
        icon,
        children,
        // --- FIX 2: Using <a> tag for preview compatibility ---
        // The <Link> component is correct for your Next.js project
        label: <Link href={key}>{label}</Link>,
    };
}

// Define menu items based on your folder structure
const menuItems = [
    getItem('Dashboard', '/admin/dashboard', <AppstoreOutlined />),
    getItem('Bookings', '/admin/bookings', <CalendarOutlined />),
    getItem('Rooms', '/admin/rooms', <ShopOutlined />),
    getItem('Guests', '/admin/guests', <TeamOutlined />),
    getItem('Employees', '/admin/employees', <SolutionOutlined />), // <-- ADDED
    getItem('Salary', '/admin/salary', <AccountBookOutlined />), // <-- ADDED
    getItem('Payments', '/admin/payments', <DollarCircleOutlined />),
    getItem('Settings', '/admin/settings', <SettingOutlined />),
];

// --- Menu for User Dropdown ---
const userMenu = (
    <Menu
        items={[
            {
                key: '1',
                icon: <UserOutlined />,
                label: 'View Profile',
            },
            {
                key: '2',
                icon: <LogoutOutlined />,
                label: 'Logout',
                danger: true,
            },
        ]}
    />
);

/**
 * This is the main layout for the /admin section of your app.
 * It uses Ant Design's Layout component to create a common dashboard UI.
 * The `children` prop will be any page or nested layout inside /admin.
 */
export default function AdminLayout({ children }) {
    const [collapsed, setCollapsed] = useState(false);

    // --- FIX 3: Using window.location for preview compatibility ---
    // The usePathname() hook is correct for your Next.js project
    const pathname = typeof window !== 'undefined' ? window.location.pathname : '';

    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    // Determine the selected menu key based on the current pathname
    const selectedKey = menuItems.find(item => pathname.startsWith(item.key))?.key || '/admin/dashboard';

    return (
        // ConfigProvider is necessary for Ant Design components to work
        <ConfigProvider
            theme={{
                components: {
                    Layout: {
                        siderBg: '#ffffff', // Set sider background to white
                    },
                    Menu: {
                        itemBg: '#ffffff', // Set menu item background to white
                        itemHoverBg: '#f0f5ff', // Light blue on hover
                        itemSelectedBg: '#e6f7ff', // A bit darker blue when selected
                        itemSelectedColor: '#1890ff', // Blue text color when selected
                    },
                },
            }}
        >
            <Layout style={{ minHeight: '100vh' }}>
                <Sider
                    trigger={null}
                    collapsible
                    collapsed={collapsed}
                    width={220}
                    style={{
                        background: colorBgContainer,
                        borderRight: '1ex solid #f0f0f0', // Subtle border
                    }}
                >
                    <div
                        style={{
                            height: '64px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '16px',
                            fontWeight: 'bold',
                            fontSize: '18px',
                            color: '#1890ff',
                        }}
                    >
                        {/* Show full logo or just 'A' when collapsed */}
                        {collapsed ? 'A' : 'Admin Panel'}
                    </div>
                    <Menu
                        mode="inline"
                        selectedKeys={[selectedKey]} // Highlight the active item
                        items={menuItems}
                        style={{ borderRight: 0 }} // Remove default Menu border
                    />
                </Sider>
                <Layout>
                    <Header
                        style={{
                            padding: '0 24px 0 0', // Adjusted padding
                            background: colorBgContainer,
                            borderBottom: '1px solid #f0f0f0',
                            display: 'flex', // Added flex for layout
                            alignItems: 'center', // Added flex for layout
                            justifyContent: 'space-between', // Added flex for layout
                        }}
                    >
                        <Button
                            type="text"
                            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                            onClick={() => setCollapsed(!collapsed)}
                            style={{
                                fontSize: '16px',
                                width: 64,
                                height: 64,
                            }}
                        />

                        {/* --- User Avatar and Dropdown --- */}
                        <Dropdown menu={userMenu} trigger={['click']}>
                            <a onClick={(e) => e.preventDefault()}>
                                <Space>
                                    <Avatar icon={<UserOutlined />} />
                                    <span style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                                        Admin User
                                    </span>
                                </Space>
                            </a>
                        </Dropdown>
                    </Header>
                    <Content
                        style={{
                            margin: '24px 16px',
                            padding: 24,
                            minHeight: 280,
                            background: colorBgContainer,
                            borderRadius: borderRadiusLG,
                        }}
                    >
                        {/* This is where your page content (e.g., from app/admin/dashboard/page.js) will be rendered */}
                        {children}
                    </Content>
                    {/* <Footer style={{ textAlign: 'center' }}>
                        Your Admin Panel ©{new Date().getFullYear()}
                    </Footer> */}
                </Layout>
            </Layout>
        </ConfigProvider>
    );
}

/**
 * --- IMPORTANT SETUP ---
 *
 * To make Ant Design work correctly with the Next.js App Router,
 * you need to do two things:
 *
 * 1. INSTALL PACKAGES:
 * npm install antd @ant-design/icons
 * OR
 * yarn add antd @ant-design/icons
 *
 * 2. SET UP AntdRegistry IN YOUR ROOT LAYOUT (app/layout.js):
 * You must create a new file, e.g., `app/AntdRegistry.js`,
 * and then use it in your *root* `app/layout.js` to prevent
 * CSS-in-JS issues (like styles flashing on load).
 *
 * Create `app/AntdRegistry.js`:
 * ----------------------------------
 * 'use client';
 * * import React from 'react';
 * import { createCache, extractStyle, StyleProvider } from '@ant-design/cssinjs';
 * import { useServerInsertedHTML } from 'next/navigation';
 * * const AntdRegistry = ({ children }) => {
 * const cache = React.useMemo(() => createCache(), []);
 * useServerInsertedHTML(() => (
 * <style id="antd" dangerouslySetInnerHTML={{ __html: extractStyle(cache, true) }} />
 * ));
 * return <StyleProvider cache={cache}>{children}</StyleProvider>;
 * };
 * * export default AntdRegistry;
 * ----------------------------------
 *
 * Then, update your ROOT `app/layout.js`:
 * ----------------------------------
 * import AntdRegistry from './AntdRegistry'; // Import the registry
 * * export default function RootLayout({ children }) {
 * return (
 * <html lang="en">
 * <body>
 * <AntdRegistry>{children}</AntdRegistry>
 * </body>
 * </html>
 * );
 * }
 * ----------------------------------
 */