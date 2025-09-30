"use client";

import { Form, AutoComplete, Input, Select, Button, Space, Breadcrumb } from 'antd';
import { Link } from 'react-router-dom';
import { SearchOutlined, PlusOutlined, ExportOutlined, ClearOutlined } from '@ant-design/icons';
import type { JSX } from 'react';
import { useCategoryListQuery } from '../../hooks/useCategoryQueries';
import type { Category } from '../../types/category';

interface CategoriesFiltersProps {
  searchTerm: string;
  onSearch: (value: string) => void;
  suggestions?: { value: string; label: JSX.Element }[];
  onFilterChange: (filters: { search?: string; category?: string; is_active?: boolean }) => void;
  initialFilters: { search?: string; category?: string; is_active?: boolean };
}

const CategoriesFilters = ({ searchTerm, onSearch, suggestions, onFilterChange, initialFilters }: CategoriesFiltersProps) => {
  const [form] = Form.useForm();
  const { data: categories, isLoading: categoriesLoading } = useCategoryListQuery({ include_count: true });

  const handleReset = () => {
    form.resetFields();
    onSearch('');
    onFilterChange({});
  };

  const handleFinish = (values: { search?: string; category?: string; is_active?: boolean }) => {
    onSearch(values.search || '');
    onFilterChange({
      search: values.search?.trim(),
      category: values.category,
      is_active: values.is_active,
    });
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { title: <Link to="/dashboard">Dashboard</Link> },
          { title: 'Products' },
        ]}
      />
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Product</h1>
        <Space>
          <Button icon={<ExportOutlined />}>Export</Button>
          <Link to="/products/new">
            <Button type="primary" icon={<PlusOutlined />}>
              Add Product
            </Button>
          </Link>
        </Space>
      </div>
      <Form
        form={form}
        layout="inline"
        initialValues={initialFilters}
        onFinish={handleFinish}
        style={{ marginBottom: 16 }}
      >
        <Form.Item name="search">
          <AutoComplete
            options={suggestions}
            value={searchTerm}
            onChange={onSearch}
            onSelect={onSearch}
            style={{ width: 200 }}
            allowClear
          >
            <Input placeholder="Search product..." prefix={<SearchOutlined className="text-gray-400" />} />
          </AutoComplete>
        </Form.Item>
        <Form.Item name="category">
          <Select
            placeholder="Chọn danh mục"
            allowClear
            loading={categoriesLoading}
            style={{ width: 200 }}
          >
            {categories?.map((category: Category) => (
              <Select.Option key={category.id} value={category.id}>
                {category.name} {category.products?.[0]?.count != null ? `(${category.products[0].count})` : ''}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="is_active">
          <Select
            placeholder="Chọn trạng thái"
            allowClear
            style={{ width: 150 }}
          >
            <Select.Option value={true}>Published</Select.Option>
            <Select.Option value={false}>Draft</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
              Lọc
            </Button>
            <Button icon={<ClearOutlined />} onClick={handleReset}>
              Xóa bộ lọc
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </div>
  );
};

export default CategoriesFilters;