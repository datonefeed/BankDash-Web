"use client";

import type React from "react";
import { Row, Col, Card, Statistic } from "antd";
import { DollarOutlined, ShoppingCartOutlined, UserOutlined, TagOutlined } from "@ant-design/icons";
import type { DashboardOverview } from "../../hooks/useDashboardQueries";

interface StatsCardsProps {
  stats?: DashboardOverview;
  loading?: boolean;
}

const StatsCards: React.FC<StatsCardsProps> = ({ stats, loading }) => {
  const statConfigs = [
    {
      title: "Total Revenue",
      value: stats?.totalRevenue,
      prefix: "$",
      precision: 0,
      valueStyle: { color: "#1890ff" },
      icon: <DollarOutlined className="text-2xl text-blue-500" />,
      trend: stats?.totalRevenue ? `+${((stats.totalRevenue / 1000) * 10).toFixed(0)}%` : "0%",
      trendColor: "text-green-500",
    },
    {
      title: "Total Orders",
      value: stats?.totalOrders,
      precision: 0,
      valueStyle: { color: "#52c41a" },
      icon: <ShoppingCartOutlined className="text-2xl text-green-500" />,
      trend: stats?.totalOrders ? `+${((stats.totalOrders / 1000) * 10).toFixed(0)}%` : "0%",
      trendColor: "text-green-500",
    },
    {
      title: "Total Customers",
      value: stats?.totalCustomers,
      precision: 0,
      valueStyle: { color: "#fa541c" },
      icon: <UserOutlined className="text-2xl text-orange-500" />,
      trend: "0%",
      trendColor: "text-gray-500",
    },
    {
      title: "Pending Orders",
      value: stats?.pendingOrders,
      precision: 0,
      valueStyle: { color: "#722ed1" },
      icon: <TagOutlined className="text-2xl text-purple-500" />,
      trend: stats?.pendingOrders ? `${((stats.pendingOrders / 100) * 5).toFixed(0)}%` : "0%",
      trendColor: stats?.pendingOrders && stats.pendingOrders >= 0 ? "text-green-500" : "text-red-500",
    },
  ];

  return (
    <Row gutter={[24, 24]}>
      {statConfigs.map((stat, index) => (
        <Col xs={24} sm={12} md={6} key={index}>
          <Card className="stat-card" loading={loading}>
            <div className="flex items-center justify-between mb-4">
              {stat.icon}
              <span className={`text-sm font-medium ${stat.trendColor}`}>{stat.trend}</span>
            </div>
            <div className="text-gray-600 text-sm mb-2">{stat.title}</div>
            <Statistic
              value={stat.value || 0}
              prefix={stat.prefix}
              precision={stat.precision}
              valueStyle={stat.valueStyle}
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default StatsCards;