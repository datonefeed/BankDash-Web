"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Card, Table, Button, Pagination } from "antd";
import type { ColumnsType } from "antd/es/table";
import { FilterOutlined } from "@ant-design/icons";
import type { TopProduct } from "../../hooks/useDashboardQueries";

interface TopSellingProductsProps {
  products?: TopProduct[];
  loading?: boolean;
}

const TopSellingProducts: React.FC<TopSellingProductsProps> = ({ products = [], loading }) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 3;

  // Reset currentPage khi products thay đổi
  useEffect(() => {
    setCurrentPage(1);
  }, [products]);

  // Kiểm tra trang hợp lệ
  useEffect(() => {
    const maxPage = Math.ceil(products.length / pageSize);
    if (currentPage > maxPage && maxPage > 0) {
      setCurrentPage(maxPage);
    }
  }, [products, currentPage, pageSize]);

  const paginatedData = products.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const columns: ColumnsType<TopProduct> = [
    {
      title: "Product",
      dataIndex: "name",
      key: "name",
      render: (text: string, record: TopProduct) => (
        <div>
          <div className="font-medium text-gray-900">{text}</div>
          {record.image_url ? (
            <img src={record.image_url} alt={text} className="w-12 h-12 object-cover mt-1 rounded" />
          ) : (
            <div className="text-sm text-gray-400 mt-1">No image</div>
          )}
        </div>
      ),
    },
    {
      title: "Sales",
      dataIndex: "totalSold",
      key: "totalSold",
      sorter: (a, b) => a.totalSold - b.totalSold,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number) => `$${price.toFixed(2)}`,
    },
  ];

  const startIndex = products.length > 0 ? (currentPage - 1) * pageSize + 1 : 0;
  const endIndex = Math.min(currentPage * pageSize, products.length);

  return (
    <Card
      title="Top Selling Products"
      extra={<Button icon={<FilterOutlined />} size="small">Filters</Button>}
      className="dashboard-card"
      loading={loading}
    >
      {products.length === 0 && !loading ? (
        <div className="text-center text-gray-500 py-4">No products available</div>
      ) : (
        <>
          <Table
            columns={columns}
            dataSource={paginatedData}
            rowKey={(record) => record.id || `${record.name}-${record.totalSold}`}
            pagination={false}
            size="small"
          />
          <div className="flex justify-between items-center mt-2">
            <div className="text-sm text-gray-500">
              Showing {startIndex}-{endIndex} from {products.length}
            </div>
            <Pagination
              current={currentPage}
              total={products.length}
              pageSize={pageSize}
              showSizeChanger={false}
              size="small"
              onChange={(page) => setCurrentPage(page)}
            />
          </div>
        </>
      )}
    </Card>
  );
};

export default TopSellingProducts;