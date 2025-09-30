"use client";

import type React from "react";
import { Card } from "antd";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip } from "recharts";
import type { SalesChart } from "../../hooks/useDashboardQueries";

interface StatisticsChartProps {
  statistics?: SalesChart[];
  loading?: boolean;
}

const StatisticsChart: React.FC<StatisticsChartProps> = ({ statistics = [], loading }) => {
  return (
    <Card title="Statistics" extra="Revenue and Orders" className="dashboard-card" loading={loading}>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={statistics}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#666" }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#666" }} />
            <Tooltip
              formatter={(value: number, name: string) =>
                name === "revenue" ? `$${value.toFixed(2)}` : value
              }
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
              name="Revenue ($)"
            />
            <Line
              type="monotone"
              dataKey="orders"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={{ fill: "#f59e0b", strokeWidth: 2, r: 4 }}
              name="Orders"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default StatisticsChart;