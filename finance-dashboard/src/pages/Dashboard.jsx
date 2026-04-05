import { useState } from "react";
import SummaryCard from "../components/SummaryCard";
import TransactionTable from "../components/TransactionTable";
import Filters from "../components/Filters";
import RoleSwitcher from "../components/RoleSwitcher";
import Insights from "../components/Insights";
import SpendingChart from "../components/SpendingChart";
import LineChartComponent from "../components/LineChart"; // ✅ NEW
import { transactions } from "../data/mockData";
import "./Dashboard.css";

export default function Dashboard() {
  // 🔹 State
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("viewer");

  // 🔹 Calculations
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expenses;

  return (
    <div className="dashboard">
      {/* 🔹 Header */}
      <div className="header">
        <h1>Finance Dashboard</h1>
        <RoleSwitcher role={role} setRole={setRole} />
      </div>

      {/* 🔹 Summary Section */}
      <h3>Overview</h3>
      <div className="cards">
        <SummaryCard title="Balance" value={balance} />
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expenses" value={expenses} />
      </div>

      {/* 🔹 Charts Section */}
      <h3>Analytics</h3>
      <SpendingChart />
      <LineChartComponent /> {/* ✅ Time-based chart */}

      {/* 🔹 Filters */}
      <Filters
        filter={filter}
        setFilter={setFilter}
        search={search}
        setSearch={setSearch}
      />

      {/* 🔹 Admin Button */}
      {role === "admin" && (
        <button className="add-btn">+ Add Transaction</button>
      )}

      {/* 🔹 Transactions */}
      <h3>Transactions</h3>
      <TransactionTable filter={filter} search={search} />

      {/* 🔹 Insights */}
      <Insights />
    </div>
  );
}