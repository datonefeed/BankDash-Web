"use client";

import type React from "react";
import { Row, Col, Button, Space, Tabs, DatePicker } from "antd";
import type { TabsProps } from "antd";
import { CalendarOutlined, PlusOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  useDashboardOverviewQuery,
  useSalesChartQuery,
  useTopProductsQuery,
  useOrderStatusQuery,
} from "../hooks/useDashboardQueries";
import StatsCards from "../components/dashboard/StatsCards";
import StatisticsChart from "../components/dashboard/StatisticsChart";
import TopSellingProducts from "../components/dashboard/TopSellingProducts";
import OrderStatusChart from "../components/dashboard/OrderStatusChart";
import RecentOrders from "../components/dashboard/RecentOrders";
import moment from "moment";

const Dashboard: React.FC = () => {
  const [type, setType] = useState<string>("overview");
  const [customDate, setCustomDate] = useState<[moment.Moment, moment.Moment] | null>(null);
  const navigate = useNavigate();

  const { data: overview, isLoading: isOverviewLoading, error: overviewError } = useDashboardOverviewQuery();
  const { data: salesChart, isLoading: isSalesChartLoading, error: salesChartError } = useSalesChartQuery();
  const { data: topProducts, isLoading: isTopProductsLoading, error: topProductsError } = useTopProductsQuery();
  const { data: orderStatus, isLoading: isOrderStatusLoading, error: orderStatusError } = useOrderStatusQuery();

  const timeFilterItems: TabsProps["items"] = [
    { key: "overview", label: "Overview" },
    { key: "sales-chart", label: "Sales Chart" },
    { key: "top-products", label: "Top Products" },
    { key: "order-status", label: "Order Status" },
    { key: "low-stock", label: "Low Stock" },
  ];

  const handleDateChange = (dates: [moment.Moment, moment.Moment] | null) => {
    setCustomDate(dates);
  };

  const isLoading = isOverviewLoading || isSalesChartLoading || isTopProductsLoading || isOrderStatusLoading;
  const error = overviewError || salesChartError || topProductsError || orderStatusError;

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <Tabs
          items={timeFilterItems}
          activeKey={type}
          onChange={setType}
          className="dashboard-tabs"
        />
        <Space>
          <DatePicker.RangePicker
            onChange={handleDateChange}
            value={customDate}
            icon={<CalendarOutlined />}
            format="YYYY-MM-DD"
            disabled={isLoading}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate("/products/new")}
            disabled={isLoading}
          >
            Add Product
          </Button>
        </Space>
      </div>

      {/* Error State */}
      {error && (
        <div className="text-red-500 text-center">Lỗi khi tải dữ liệu dashboard. Vui lòng thử lại.</div>
      )}

      {/* Stats Cards */}
      {type === "overview" && <StatsCards stats={overview} loading={isOverviewLoading} />}

      {/* Charts Row */}
      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          {type === "order-status" ? (
            <OrderStatusChart statusData={orderStatus} loading={isOrderStatusLoading} />
          ) : (
            <StatisticsChart statistics={salesChart} loading={isSalesChartLoading} />
          )}
        </Col>
        <Col xs={24} md={12}>
          <TopSellingProducts products={topProducts} loading={isTopProductsLoading} />
        </Col>
      </Row>

      {/* Recent Orders */}
      {type === "overview" && <RecentOrders orders={overview?.recentOrders} loading={isOverviewLoading} />}
    </div>
  );
};

export default Dashboard;