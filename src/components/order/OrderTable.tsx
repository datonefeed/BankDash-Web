"use client";

import { Table, Button, Dropdown, Popconfirm, message, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Link } from 'react-router-dom';
import { EyeOutlined, EditOutlined, DeleteOutlined, MoreOutlined } from '@ant-design/icons';
import { useDeleteOrderMutation } from '../../hooks/useOrderQueries';
import type { Order } from '../../types/order';

interface OrderTableProps {
  orders?: Order[];
  loading: boolean;
  pagination?: false | {
    current: number;
    pageSize: number;
    total: number;
    showSizeChanger?: boolean;
    pageSizeOptions?: string[];
    onChange: (page: number, pageSize: number) => void;
  };
}

const OrderTable = ({ orders, loading, pagination }: OrderTableProps) => {
  const { mutate: deleteOrder, isPending: isDeleting } = useDeleteOrderMutation();

  const handleDelete = (id: string, status: string) => {
    if (status === 'delivered') {
      message.error("Không thể hủy đơn hàng đã giao!");
      return;
    }
    deleteOrder(id, {
      onSuccess: () => {
        message.success("Hủy đơn hàng thành công!");
      },
      onError: (error: Error) => {
        message.error(error.message || "Không thể hủy đơn hàng");
      },
    });
  };

  const columns: ColumnsType<Order> = [
    {
      title: 'Order Number',
      dataIndex: 'order_number',
      key: 'order_number',
      width: 150,
      render: (order_number: string) => (
        <span className="font-medium">{order_number === 'string' ? 'N/A' : order_number}</span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 150,
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Total Amount',
      dataIndex: 'total_amount',
      key: 'total_amount',
      width: 150,
      render: (total: number) => `$${total.toFixed(2)}`,
    },
    {
      title: 'Payment Status',
      dataIndex: 'payment_status',
      key: 'payment_status',
      width: 150,
      render: (payment_status: string) => (
        <Tag color={getPaymentStatusColor(payment_status)}>
          {payment_status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: 'Shipping Address',
      dataIndex: 'shipping_address',
      key: 'shipping_address',
      width: 200,
      render: (address: string) => (address === 'string' ? 'N/A' : address || 'N/A'),
    },
    {
      title: 'Created At',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 150,
      sorter: (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Action',
      key: 'action',
      width: 100,
      render: (_, record) => {
        const actionMenuItems = [
          {
            key: 'view',
            label: <Link to={`/orders/view/${record.id}`}>View</Link>,
            icon: <EyeOutlined />,
          },
          {
            key: 'edit',
            label: <Link to={`/orders/edit/${record.id}`}>Edit</Link>,
            icon: <EditOutlined />,
          },
          {
            key: 'delete',
            label: (
              <Popconfirm
                title="Cancel Order"
                description="Are you sure you want to cancel this order?"
                onConfirm={() => handleDelete(record.id, record.status)}
                okText="Yes"
                cancelText="No"
                disabled={isDeleting}
              >
                Cancel
              </Popconfirm>
            ),
            icon: <DeleteOutlined />,
            danger: true,
          },
        ];
        return (
          <Dropdown menu={{ items: actionMenuItems }} placement="bottomRight">
            <Button icon={<MoreOutlined />} size="small" />
          </Dropdown>
        );
      },
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'orange';
      case 'confirmed': return 'blue';
      case 'shipping': return 'cyan';
      case 'delivered': return 'green';
      case 'cancelled': return 'red';
      default: return 'default';
    }
  };

  const getPaymentStatusColor = (payment_status: string) => {
    switch (payment_status) {
      case 'unpaid': return 'red';
      case 'paid': return 'green';
      case 'refunded': return 'orange';
      default: return 'default';
    }
  };

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={orders}
      loading={loading}
      pagination={pagination}
      size="middle"
      className="order-table"
    />
  );
};

export default OrderTable;