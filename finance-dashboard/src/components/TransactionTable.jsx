import "./TransactionTable.css";
import { transactions } from "../data/mockData";

export default function TransactionTable({ filter, search }) {
  // 🔹 Filter logic
  let filteredData = transactions;

  // Filter by type
  if (filter !== "all") {
    filteredData = filteredData.filter((t) => t.type === filter);
  }

  // Search by category
  if (search) {
    filteredData = filteredData.filter((t) =>
      t.category.toLowerCase().includes(search.toLowerCase())
    );
  }

  // 🔹 Empty state
  if (filteredData.length === 0) {
    return (
      <div className="table-container">
        <h2>Transactions</h2>
        <p className="empty-msg">No transactions found</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <h2>Transactions</h2>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>{t.category}</td>
              <td>₹{t.amount}</td>

              {/* 🔹 Color type */}
              <td className={t.type === "income" ? "income" : "expense"}>
                {t.type}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}