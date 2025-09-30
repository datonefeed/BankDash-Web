"use client";

import type React from "react";
import { Card, Button } from "antd";
import { FilterOutlined } from "@ant-design/icons";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import type { SalesByLocation } from "../../hooks/useDashboardQueries";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface SalesByLocationProps {
  locations?: SalesByLocation[];
  loading?: boolean;
}

const SalesByLocations: React.FC<SalesByLocationProps> = ({ locations = [], loading }) => {
  const chartData = {
    labels: locations.map((loc) => loc.country),
    datasets: [
      {
        label: "Sales",
        data: locations.map((loc) => loc.sales),
        backgroundColor: "rgba(59, 130, 246, 0.5)",
        borderColor: "#3b82f6",
        borderWidth: 1,
      },
      {
        label: "Amount ($)",
        data: locations.map((loc) => loc.amount),
        backgroundColor: "rgba(245, 158, 11, 0.5)",
        borderColor: "#f59e0b",
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    indexAxis: "y" as const,
    scales: {
      x: {
        beginAtZero: true,
        grid: { display: false },
      },
      y: {
        grid: { display: false },
      },
    },
    plugins: {
      legend: { position: "top" as const },
      tooltip: {
        callbacks: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          label: (context: any) => {
            let label = context.dataset.label || "";
            if (label) label += ": ";
            if (context.parsed.x !== null) {
              label += context.dataset.label === "Amount ($)"
                ? `$${context.parsed.x.toFixed(2)}`
                : context.parsed.x;
            }
            return label;
          },
        },
      },
    },
  };

  return (
    <Card
      title="Sales by Location"
      extra={<Button icon={<FilterOutlined />} size="small">Filters</Button>}
      className="dashboard-card"
      loading={loading}
    >
      <div className="text-sm text-gray-500 mb-4">Sales performance by location</div>
      <Bar data={chartData} options={chartOptions} />
    </Card>
  );
};

export default SalesByLocations;
