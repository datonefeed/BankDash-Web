"use client";

import React from "react";
import { Card } from "antd";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import type { OrderStatus } from "../../hooks/useDashboardQueries";

ChartJS.register(ArcElement, Tooltip, Legend);

interface OrderStatusChartProps {
  statusData?: OrderStatus[];
  loading?: boolean;
}

const OrderStatusChart: React.FC<OrderStatusChartProps> = ({
  statusData = [],
  loading,
}) => {
  const chartData = {
    labels: statusData.map((status) => status.status),
    datasets: [
      {
        label: "Order Count",
        data: statusData.map((status) => status.count),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
        ],
        borderColor: [
          "#ff6384",
          "#36a2eb",
          "#ffce56",
          "#4bc0c0",
          "#9966ff",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        position: "top" as const,
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `${context.label}: ${context.raw}`;
          },
        },
      },
    },
  };

  return (
    <Card title="Order Status" extra="Distribution" className="dashboard-card" loading={loading}>
      <div className="flex justify-center items-center h-90">
  <div className="w-80 h-80"> 
    <Pie data={chartData} options={options} />
  </div>
</div>

    </Card>
  );
};

export default OrderStatusChart;