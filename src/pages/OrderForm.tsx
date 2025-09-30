"use client";

import { Form, Input, Button, Breadcrumb, message, Select, InputNumber, Space } from 'antd';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useOrderQuery, useCreateOrderMutation, useUpdateOrderMutation } from '../hooks/useOrderQueries';
import { useProductSuggestionsQuery } from '../hooks/useProductQueries';
import type { OrderInput, OrderUpdate, OrderItem } from '../types/order';
import type { Product } from '../types/product';
import { SearchOutlined } from '@ant-design/icons';
import { debounce } from 'lodash';

const OrderForm: React.FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const { data: order, isLoading: isOrderLoading } = useOrderQuery(id || '');
  const { mutate: createOrder, isPending: isCreating } = useCreateOrderMutation();
  const { mutate: updateOrder, isPending: isUpdating } = useUpdateOrderMutation();
  const [searchTerm, setSearchTerm] = useState(' ');
  const { data: productSuggestions, isLoading: isProductsLoading, error: productsError } = useProductSuggestionsQuery(searchTerm);

  useEffect(() => {
    if (isEdit && order) {
      form.setFieldsValue({
        status: order.status,
        payment_status: order.payment_status,
        payment_method: order.payment_method,
        shipping_fee: order.shipping_fee,
        discount_amount: order.discount_amount,
        shipping_address: order.shipping_address,
        notes: order.notes,
        items: order.order_items.map((item: OrderItem) => ({
          product_id: item.product_id,
          quantity: item.quantity,
          unit_price: item.unit_price,
        })),
      });
    }
  }, [isEdit, order, form]);

  const handleFinish = (values: OrderInput | OrderUpdate) => {
    if (isEdit) {
      updateOrder(
        { id: id!, order: values as OrderUpdate },
        {
          onSuccess: () => {
            message.success("Cập nhật đơn hàng thành công!");
            navigate('/orders');
          },
          onError: (error: Error) => {
            message.error(error.message || "Không thể cập nhật đơn hàng");
          },
        },
      );
    } else {
      // Tính total_amount client-side
      const total_amount = values.items.reduce(
        (sum, item) => sum + item.quantity * item.unit_price,
        0
      ) + (values.shipping_fee || 0) - (values.discount_amount || 0);
      createOrder(
        { ...values, total_amount } as OrderInput,
        {
          onSuccess: () => {
            message.success("Tạo đơn hàng thành công!");
            navigate('/orders');
          },
          onError: (error: Error) => {
            message.error(error.message || "Không thể tạo đơn hàng");
          },
        },
      );
    }
  };

  const handleSearch = debounce((value: string) => {
    setSearchTerm(value);
  }, 500);

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { title: <Link to="/dashboard">Dashboard</Link> },
          { title: <Link to="/orders">Orders</Link> },
          { title: isEdit ? 'Edit Order' : 'New Order' },
        ]}
      />
      <h1 className="text-2xl font-semibold text-gray-900">{isEdit ? 'Edit Order' : 'New Order'}</h1>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        disabled={isOrderLoading || isCreating || isUpdating}
      >
        <Form.Item
          name="status"
          label="Status"
          rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
        >
          <Select placeholder="Chọn trạng thái">
            <Select.Option value="pending">Pending</Select.Option>
            <Select.Option value="confirmed">Confirmed</Select.Option>
            <Select.Option value="shipping">Shipping</Select.Option>
            <Select.Option value="delivered">Delivered</Select.Option>
            <Select.Option value="cancelled">Cancelled</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="payment_status"
          label="Payment Status"
          rules={[{ required: true, message: 'Vui lòng chọn trạng thái thanh toán!' }]}
        >
          <Select placeholder="Chọn trạng thái thanh toán">
            <Select.Option value="unpaid">Unpaid</Select.Option>
            <Select.Option value="paid">Paid</Select.Option>
            <Select.Option value="refunded">Refunded</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="payment_method"
          label="Payment Method"
        >
          <Input placeholder="Nhập phương thức thanh toán" />
        </Form.Item>
        <Form.Item
          name="shipping_fee"
          label="Shipping Fee"
        >
          <InputNumber min={0} placeholder="Nhập phí vận chuyển" style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          name="discount_amount"
          label="Discount Amount"
        >
          <InputNumber min={0} placeholder="Nhập số tiền giảm giá" style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          name="shipping_address"
          label="Shipping Address"
        >
          <Input.TextArea placeholder="Nhập địa chỉ giao hàng" rows={4} />
        </Form.Item>
        <Form.Item
          name="notes"
          label="Notes"
        >
          <Input.TextArea placeholder="Nhập ghi chú" rows={4} />
        </Form.Item>
        {!isEdit && (
          <>
            <Form.Item label="Search Products">
              <Input
                placeholder="Tìm kiếm sản phẩm..."
                prefix={<SearchOutlined />}
                onChange={(e) => handleSearch(e.target.value)}
                allowClear
              />
            </Form.Item>
            <Form.List
              name="items"
              rules={[{ validator: async (_, items) => {
                if (!items || items.length === 0) {
                  return Promise.reject(new Error('Vui lòng thêm ít nhất một sản phẩm!'));
                }
              } }]}
            >
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                      <Form.Item
                        {...restField}
                        name={[name, 'product_id']}
                        rules={[{ required: true, message: 'Chọn sản phẩm!' }]}
                      >
                        <Select
                          placeholder="Chọn sản phẩm"
                          style={{ width: 200 }}
                          loading={isProductsLoading}
                          options={productSuggestions?.map((product: Product) => ({
                            value: product.id,
                            label: product.name,
                          }))}
                          notFoundContent={productsError ? 'Lỗi khi tải sản phẩm' : 'Không tìm thấy sản phẩm'}
                        />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, 'quantity']}
                        rules={[{ required: true, message: 'Nhập số lượng!' }]}
                      >
                        <InputNumber min={1} placeholder="Số lượng" />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, 'unit_price']}
                        rules={[{ required: true, message: 'Nhập giá!' }]}
                      >
                        <InputNumber
                          min={0}
                          placeholder="Giá đơn vị"
                          onChange={(value) => {
                            // Tự động điền giá từ productSuggestions nếu có
                            const product = productSuggestions?.find((p) => p.id === form.getFieldValue(['items', name, 'product_id']));
                            if (product && value === null) {
                              form.setFieldsValue({ items: { [name]: { unit_price: product.price } } });
                            }
                          }}
                        />
                      </Form.Item>
                      <Button danger onClick={() => remove(name)}>Remove</Button>
                    </Space>
                  ))}
                  <Form.Item>
                    <Button type="dashed" onClick={() => add()} block disabled={isProductsLoading || !!productsError}>
                      Add Item
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>
          </>
        )}
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={isCreating || isUpdating}>
            {isEdit ? 'Update Order' : 'Create Order'}
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default OrderForm;