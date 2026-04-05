import { transactions } from "../data/mockData";

export default function Insights() {
  const totalTransactions = transactions.length;

  const expenses = transactions.filter(t => t.type === "expense");

  const categoryMap = {};
  expenses.forEach(t => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  const highestCategory =
    Object.keys(categoryMap).reduce((a, b) =>
      categoryMap[a] > categoryMap[b] ? a : b,
    "None");

  return (
    <div className="insights">
      <h2>Insights</h2>

      <p>Total Transactions: {totalTransactions}</p>
      <p>Highest Spending Category: {highestCategory}</p>
      <p>Monthly Comparison: Stable (Demo)</p>
    </div>
  );
}