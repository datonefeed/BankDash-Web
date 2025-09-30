"use client";

import type React from "react";
import { useEffect, useMemo, useState } from "react";
import { Card, Pagination, Breadcrumb, Button, Space, Input } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { useCategoryListQuery } from "../hooks/useCategoryQueries";
import { useCategoryStore } from "../stores/categoryStore";
import CategoryTable from "../components/category/CategoryTable";
import { debounce } from "lodash";
import Fuse from "fuse.js";

const Categories: React.FC = () => {
  const { filters, setFilters } = useCategoryStore();
  const { data: categories, isLoading } = useCategoryListQuery({ include_count: true });
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const navigate = useNavigate();

  // Đồng bộ filters với URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.page !== 1) params.set('page', filters.page.toString());
    if (filters.limit !== 5) params.set('limit', filters.limit.toString());
    if (filters.search) params.set('search', filters.search);

    const queryString = params.toString();
    navigate(queryString ? `/categories?${queryString}` : '/categories');
  }, [filters, navigate]);

  // Tìm kiếm client-side với Fuse.js
  const fuse = useMemo(() => {
    return new Fuse(categories || [], {
      keys: ["name", "description"],
      threshold: 0.4,
    });
  }, [categories]);

  const filteredCategories = searchTerm
    ? fuse.search(searchTerm).map((result) => result.item)
    : categories || [];

  const handleSearch = debounce((value: string) => {
    setSearchTerm(value);
    setFilters({ search: value, page: 1 });
  }, 500);

  // Phân trang client-side
  const paginatedCategories = useMemo(() => {
    const start = (filters.page - 1) * filters.limit;
    const end = start + filters.limit;
    return filteredCategories.slice(start, end);
  }, [filteredCategories, filters.page, filters.limit]);

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { title: <Link to="/dashboard">Dashboard</Link> },
          { title: 'Categories' },
        ]}
      />
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Categories</h1>
        <Space>
          <Input
            placeholder="Search categories..."
            prefix={<SearchOutlined />}
            onChange={(e) => handleSearch(e.target.value)}
            value={searchTerm}
            style={{ width: 200 }}
            allowClear
          />
          <Link to="/categories/new">
            <Button type="primary" icon={<PlusOutlined />}>
              Add Category
            </Button>
          </Link>
        </Space>
      </div>
      <Card className="dashboard-card">
        <CategoryTable
          categories={paginatedCategories}
          loading={isLoading}
          pagination={{
            current: filters.page,
            pageSize: filters.limit,
            total: filteredCategories.length,
            showSizeChanger: true,
            pageSizeOptions: ['5','10', '20', '50'],
            onChange: (page, pageSize) => setFilters({ page, limit: pageSize }),
          }}
        />
      </Card>
    </div>
  );
};

export default Categories;