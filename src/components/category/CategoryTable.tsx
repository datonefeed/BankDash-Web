"use client";

import { Table, Button, Dropdown, Popconfirm, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Link } from 'react-router-dom';
import { EyeOutlined, EditOutlined, DeleteOutlined, MoreOutlined } from '@ant-design/icons';
import { useDeleteCategoryMutation } from '../../hooks/useCategoryQueries';
import type { Category } from '../../types/category';

interface CategoryTableProps {
  categories?: Category[];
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

const CategoryTable = ({ categories, loading, pagination }: CategoryTableProps) => {
  const { mutate: deleteCategory, isPending: isDeleting } = useDeleteCategoryMutation();

  const handleDelete = (id: string) => {
    deleteCategory(id, {
      onSuccess: () => {
        message.success("Xóa danh mục thành công!");
      },
      onError: (error: Error) => {
        message.error(error.message || "Không thể xóa danh mục");
      },
    });
  };

  const columns: ColumnsType<Category> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (name: string) => <span className="font-medium text-gray-900">{name}</span>,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      width: 300,
      render: (description: string) => description || 'N/A',
    },
    {
      title: 'Product Count',
      dataIndex: 'products',
      key: 'product_count',
      width: 150,
      render: (products?: [{ count: number }]) => products?.[0]?.count ?? 'N/A',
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
            label: <Link to={`/categories/view/${record.id}`}>View</Link>,
            icon: <EyeOutlined />,
          },
          {
            key: 'edit',
            label: <Link to={`/categories/edit/${record.id}`}>Edit</Link>,
            icon: <EditOutlined />,
          },
          {
            key: 'delete',
            label: (
              <Popconfirm
                title="Delete Category"
                description="Are you sure you want to delete this category?"
                onConfirm={() => handleDelete(record.id)}
                okText="Yes"
                cancelText="No"
                disabled={isDeleting}
              >
                Delete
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

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={categories}
      loading={loading}
      pagination={pagination}
      size="middle"
      className="category-table"
    />
  );
};

export default CategoryTable;