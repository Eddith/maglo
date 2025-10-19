"use client";

import useWorkingCapital from "@/services/financial/working-capital";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function WorkingCapital() {
  const { data: working } = useWorkingCapital();

  const rows = working?.data?.data.map((item) => ({
    day: item.month,
    income: item.income,
    expenses: item.expense,
  }));

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">Working Capital</h3>
        <span className="text-xs text-neutral-500">Last 7 days</span>
      </div>
      <div className="h-64">
        <ResponsiveContainer>
          <LineChart data={rows}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="income"
              stroke="#16a34a"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="expenses"
              stroke="#a3e635"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
