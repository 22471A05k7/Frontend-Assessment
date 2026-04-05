import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import { transactions } from "../data/mockData";

export default function SpendingChart() {
  const expenses = transactions.filter(t => t.type === "expense");

  const dataMap = {};

  expenses.forEach(t => {
    dataMap[t.category] =
      (dataMap[t.category] || 0) + t.amount;
  });

  const data = Object.keys(dataMap).map(key => ({
    name: key,
    value: dataMap[key],
  }));

  const COLORS = ["#4CAF50", "#FF9800", "#F44336", "#3B82F6"];

  return (
    <div style={{ background: "white", padding: "20px", borderRadius: "10px", marginTop: "20px" }}>
      <h2>Spending Breakdown</h2>

      <PieChart width={400} height={300}>
        <Pie
          data={data}
          dataKey="value"
          outerRadius={100}
          label
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}