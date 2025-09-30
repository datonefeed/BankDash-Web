"use client";

import type React from "react";
import { useEffect } from "react";
import { Card, Breadcrumb, Button, Space, Input, Select, Form } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { PlusOutlined, SearchOutlined, ClearOutlined, FilterOutlined } from '@ant-design/icons';
import { useOrderListQuery } from "../hooks/useOrderQueries";
import { useOrderStore } from "../stores/orderStore";
import OrderTable from "../components/order/OrderTable";
import { debounce } from "lodash";

const Orders: React.FC = () => {
  const { filters, setFilters } = useOrderStore();
  const { data: orderData, isLoading } = useOrderListQuery(filters);
  const navigate = useNavigate();
  const [form] = Form.useForm();

  // Đồng bộ filters với URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.page !== 1) params.set('page', filters.page.toString());
    if (filters.limit !== 10) params.set('limit', filters.limit.toString());
    if (filters.search) params.set('search', filters.search);
    if (filters.status) params.set('status', filters.status);
    if (filters.payment_status) params.set('payment_status', filters.payment_status);

    const queryString = params.toString();
    navigate(queryString ? `/orders?${queryString}` : '/orders');
  }, [filters, navigate]);

  // Đồng bộ form với filters ban đầu
  useEffect(() => {
    form.setFieldsValue({
      search: filters.search,
      status: filters.status,
      payment_status: filters.payment_status,
    });
  }, [filters, form]);

  const handleSearch = debounce((value: string) => {
    setFilters({ search: value, page: 1 });
  }, 500);

  const handleFinish = (values: { search?: string; status?: string; payment_status?: string }) => {
    setFilters({
      search: values.search?.trim(),
      status: values.status,
      payment_status: values.payment_status,
      page: 1,
    });
  };

  const handleReset = () => {
    form.resetFields();
    setFilters({ page: 1, limit: 10, search: undefined, status: undefined, payment_status: undefined });
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { title: <Link to="/dashboard">Dashboard</Link> },
          { title: 'Orders' },
        ]}
      />
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Orders</h1>
        <Space>
          <Link to="/orders/new">
            <Button type="primary" icon={<PlusOutlined />}>
              Add Order
            </Button>
          </Link>
        </Space>
      </div>
      <Form
        form={form}
        layout="inline"
        initialValues={{
          search: filters.search,
          status: filters.status,
          payment_status: filters.payment_status,
        }}
        onFinish={handleFinish}
        style={{ marginBottom: 16 }}
      >
        <Form.Item name="search">
          <Input
            placeholder="Search order number..."
            prefix={<SearchOutlined />}
            onChange={(e) => handleSearch(e.target.value)}
            style={{ width: 200 }}
            allowClear
          />
        </Form.Item>
        <Form.Item name="status">
          <Select
            placeholder="Select status"
            allowClear
            style={{ width: 150 }}
          >
            <Select.Option value="pending">Pending</Select.Option>
            <Select.Option value="confirmed">Confirmed</Select.Option>
            <Select.Option value="shipping">Shipping</Select.Option>
            <Select.Option value="delivered">Delivered</Select.Option>
            <Select.Option value="cancelled">Cancelled</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item name="payment_status">
          <Select
            placeholder="Select payment status"
            allowClear
            style={{ width: 150 }}
          >
            <Select.Option value="unpaid">Unpaid</Select.Option>
            <Select.Option value="paid">Paid</Select.Option>
            <Select.Option value="refunded">Refunded</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" icon={<FilterOutlined />}>
              Filter
            </Button>
            <Button icon={<ClearOutlined />} onClick={handleReset}>
              Reset
            </Button>
          </Space>
        </Form.Item>
      </Form>
      <Card className="dashboard-card">
        <OrderTable
          orders={orderData?.orders}
          loading={isLoading}
          pagination={{
            current: filters.page,
            pageSize: filters.limit,
            total: orderData?.pagination.total || 0,
            showSizeChanger: true,
            pageSizeOptions: ['5', '10', '20', '50'],
            onChange: (page, pageSize) => setFilters({ page, limit: pageSize }),
          }}
        />
      </Card>
    </div>
  );
};

export default Orders;