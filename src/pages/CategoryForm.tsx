"use client";

import { Form, Input, Button, Breadcrumb, message } from 'antd';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useCategoryQuery, useCreateCategoryMutation, useUpdateCategoryMutation } from '../hooks/useCategoryQueries';
import type { CategoryInput } from '../types/category';

const CategoryForm: React.FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const { data: category, isLoading: isCategoryLoading } = useCategoryQuery(id || '');
  const { mutate: createCategory, isPending: isCreating } = useCreateCategoryMutation();
  const { mutate: updateCategory, isPending: isUpdating } = useUpdateCategoryMutation();

  useEffect(() => {
    if (isEdit && category) {
      form.setFieldsValue({
        name: category.name,
        description: category.description,
        image_url: category.image_url,
      });
    }
  }, [isEdit, category, form]);

  const handleFinish = (values: CategoryInput) => {
    if (isEdit) {
      updateCategory(
        { id: id!, category: values },
        {
          onSuccess: () => {
            message.success("Cập nhật danh mục thành công!");
            navigate('/categories');
          },
          onError: (error: Error) => {
            message.error(error.message || "Không thể cập nhật danh mục");
          },
        },
      );
    } else {
      createCategory(values, {
        onSuccess: () => {
          message.success("Thêm danh mục thành công!");
          navigate('/categories');
        },
        onError: (error: Error) => {
          message.error(error.message || "Không thể thêm danh mục");
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { title: <Link to="/dashboard">Dashboard</Link> },
          { title: <Link to="/categories">Categories</Link> },
          { title: isEdit ? 'Edit Category' : 'New Category' },
        ]}
      />
      <h1 className="text-2xl font-semibold text-gray-900">{isEdit ? 'Edit Category' : 'New Category'}</h1>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        disabled={isCategoryLoading || isCreating || isUpdating}
      >
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: 'Vui lòng nhập tên danh mục!' }]}
        >
          <Input placeholder="Nhập tên danh mục" />
        </Form.Item>
        <Form.Item
          name="description"
          label="Description"
        >
          <Input.TextArea placeholder="Nhập mô tả danh mục" rows={4} />
        </Form.Item>
        <Form.Item
          name="image_url"
          label="Image URL"
        >
          <Input placeholder="Nhập URL hình ảnh" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={isCreating || isUpdating}>
            {isEdit ? 'Update Category' : 'Create Category'}
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default CategoryForm;