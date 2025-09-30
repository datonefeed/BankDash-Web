"use client";

import type React from "react";
import { Card, Progress } from "antd";
import type { SalesProgress } from "../../hooks/useDashboardQueries";

interface SalesProgressProps {
  progress?: SalesProgress;
  loading?: boolean;
}

const SalesProgresss: React.FC<SalesProgressProps> = ({ progress, loading }) => {
  return (
    <Card title="Sales Progress" extra="This Quarter" className="dashboard-card" loading={loading}>
      <div className="text-center h-80">
        <Progress
          type="circle"
          percent={progress?.percentage || 0}
          size={200}
          strokeColor="#3b82f6"
          format={(percent) => (
            <div>
              <div className="text-3xl font-bold text-gray-900">{percent?.toFixed(2)}%</div>
              <div className={`text-sm ${progress?.change && progress.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                {progress?.change ? `${progress.change >= 0 ? "+" : ""}${progress.change}%` : "0%"}
              </div>
            </div>
          )}
        />
        <div className="mt-6 text-sm text-gray-600">
          You {progress?.change && progress.change >= 0 ? "succeed" : "lost"} earn{" "}
          <span className="font-semibold text-gray-900">${progress?.revenue_today?.toFixed(2) || 0}</span> today, its{" "}
          {progress?.change && progress.change >= 0 ? "higher" : "lower"} than yesterday
        </div>
        <div className="flex justify-between mt-6 pt-4 border-t border-gray-100">
          <div className="text-center">
            <div className="text-xs text-gray-500">Target</div>
            <div className="text-lg font-semibold text-gray-900">${progress?.target?.toFixed(2) || 0}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">Revenue</div>
            <div className="text-lg font-semibold text-gray-900">${progress?.revenue_quarter?.toFixed(2) || 0}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">Today</div>
            <div className="text-lg font-semibold text-gray-900">${progress?.revenue_today?.toFixed(2) || 0}</div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default SalesProgresss;