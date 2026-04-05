import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { transactions } from "../data/mockData";

export default function LineChartComponent() {
  // Convert transactions into chart data
  const data = transactions.map((t) => ({
    date: t.date,
    amount: t.amount,
  }));

  return (
    <div className="chart-box">
      <h3>Spending Trend</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="#2563eb" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}