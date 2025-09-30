"use client";

import { Card, Breadcrumb, Descriptions, Table, Tag } from 'antd';
import { Link, useParams } from 'react-router-dom';
import { useOrderQuery } from '../hooks/useOrderQueries';
import type { OrderDetail} from '../types/order';

const OrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: order, isLoading } = useOrderQuery(id || '');

  const columns = [
    {
      title: 'Product',
      dataIndex: ['products', 'name'],
      key: 'product_name',
      render: (name: string) => name || 'N/A',
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: 'Unit Price',
      dataIndex: 'unit_price',
      key: 'unit_price',
      render: (price: number) => `$${price.toFixed(2)}`,
    },
    {
      title: 'Total Price',
      dataIndex: 'total_price',
      key: 'total_price',
      render: (total: number) => `$${total.toFixed(2)}`,
    },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { title: <Link to="/dashboard">Dashboard</Link> },
          { title: <Link to="/orders">Orders</Link> },
          { title: 'Order Detail' },
        ]}
      />
      <h1 className="text-2xl font-semibold text-gray-900">Order Detail</h1>
      <Card loading={isLoading}>
        {order && (
          <>
            <Descriptions title={`Order #${order.order_number === 'string' ? 'N/A' : order.order_number}`} bordered>
              <Descriptions.Item label="Status">
                <Tag color={getStatusColor(order.status)}>{order.status.toUpperCase()}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Payment Status">
                <Tag color={getPaymentStatusColor(order.payment_status)}>{order.payment_status.toUpperCase()}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Total Amount">${order.total_amount.toFixed(2)}</Descriptions.Item>
              <Descriptions.Item label="Shipping Fee">${(order.shipping_fee || 0).toFixed(2)}</Descriptions.Item>
              <Descriptions.Item label="Discount Amount">${(order.discount_amount || 0).toFixed(2)}</Descriptions.Item>
              <Descriptions.Item label="Payment Method">{order.payment_method === 'string' ? 'N/A' : order.payment_method || 'N/A'}</Descriptions.Item>
              <Descriptions.Item label="Shipping Address">{order.shipping_address === 'string' ? 'N/A' : order.shipping_address || 'N/A'}</Descriptions.Item>
              <Descriptions.Item label="Notes">{order.notes === 'string' ? 'N/A' : order.notes || 'N/A'}</Descriptions.Item>
              <Descriptions.Item label="Created At">{new Date(order.created_at).toLocaleString()}</Descriptions.Item>
            </Descriptions>
            <h3 className="mt-6 mb-4 text-lg font-semibold">Order Items</h3>
            <Table
              rowKey="id"
              columns={columns}
              dataSource={order.order_items || []}
              pagination={false}
            />
          </>
        )}
      </Card>
    </div>
  );
};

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

export default OrderDetail;