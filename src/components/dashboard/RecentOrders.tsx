"use client";

import type React from "react";
import { Card, Table, Tag, Button, Checkbox } from "antd";
import type { ColumnsType } from "antd/es/table";
import { FilterOutlined, EyeOutlined, EditOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import type { Order } from "../../types/order";

interface RecentOrdersProps {
  orders?: Order[];
  loading?: boolean;
}

const RecentOrders: React.FC<RecentOrdersProps> = ({ orders = [], loading }) => {
  const navigate = useNavigate();

  const columns: ColumnsType<Order> = [
    {
      title: "",
      dataIndex: "select",
      key: "select",
      width: 50,
      render: () => <Checkbox />,
    },
    {
      title: "Order Number",
      dataIndex: "order_number",
      key: "order_number",
      render: (order_number: string) => (
        <span className="text-blue-600 font-medium">#{order_number}</span>
      ),
    },
    {
      title: "Customer",
      dataIndex: "customer_id",
      key: "customer_id",
      render: (_, record: Order) => (
        <div>
          <div className="font-medium text-gray-900">{record.customers?.name || "N/A"}</div>
          <div className="text-sm text-gray-500">{record.customers?.email || "N/A"}</div>
        </div>
      ),
    },
    {
      title: "Date",
      dataIndex: "created_at",
      key: "created_at",
      sorter: (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      render: (date: string) => new Date(date).toLocaleString(),
    },
    {
      title: "Total",
      dataIndex: "total_amount",
      key: "total_amount",
      sorter: (a, b) => a.total_amount - b.total_amount,
      render: (total: number) => `$${total.toFixed(2)}`,
    },
    {
      title: "Payment",
      dataIndex: "payment_method",
      key: "payment_method",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: Order["status"]) => {
        const colors: Record<Order["status"], string> = {
          pending: "orange",
          confirmed: "blue",
          shipping: "cyan",
          delivered: "green",
          cancelled: "red",
        };
        return <Tag color={colors[status]}>{status.toUpperCase()}</Tag>;
      },
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <div className="flex space-x-2">
          <Button
            icon={<EyeOutlined />}
            size="small"
            onClick={() => navigate(`/orders/view/${record.id}`)}
          />
          <Button
            icon={<EditOutlined />}
            size="small"
            onClick={() => navigate(`/orders/edit/${record.id}`)}
          />
        </div>
      ),
    },
  ];

  return (
    <Card
      title={
        <div className="flex items-center space-x-2">
          <span>Recent Orders</span>
          {orders.length > 0 && <Tag color="green">+{orders.length} Orders</Tag>}
        </div>
      }
      extra={
        <div className="flex space-x-2">
          <Button icon={<FilterOutlined />} size="small">
            Filters
          </Button>
          <Button type="primary" size="small" onClick={() => navigate("/orders")}>
            See More
          </Button>
        </div>
      }
      className="dashboard-card"
      loading={loading}
    >
      <Table
        columns={columns}
        dataSource={orders}
        rowKey="id"
        pagination={{
          current: 1,
          total: orders.length,
          pageSize: 5,
          showSizeChanger: false,
          size: "small",
        }}
        size="small"
      />
      <div className="text-sm text-gray-500 mt-2">Showing 1-{Math.min(5, orders.length)} from {orders.length}</div>
    </Card>
  );
};

export default RecentOrders;