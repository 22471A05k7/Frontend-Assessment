Finance Dashboard

## 📌 Overview
A clean and interactive **Finance Dashboard** built using React.  
This application helps users track their financial activity, view transactions, and gain insights through visualizations.



 Features

### 📊 Dashboard Overview
- Summary cards:
  - Total Balance
  - Total Income
  - Total Expenses

### 📈 Data Visualization
- 📉 Line Chart (Spending Trend over time)
- 🥧 Pie Chart (Category-wise spending breakdown)

### 💳 Transactions Section
- View all transactions
- Includes:
  - Date
  - Category
  - Amount
  - Type (Income/Expense)
- 🔍 Search functionality
- 🎯 Filter by type

### 👤 Role-Based UI
- **Viewer**: Can only view data  
- **Admin**: Can add transactions (UI simulation)

### 💡 Insights Section
- Total number of transactions
- Highest spending category
- Total amount overview

### ⚠️ Edge Case Handling
- Displays **"No transactions found"** when data is empty

---

## 🛠 Tech Stack

- ⚛️ React (Vite)
- 🎨 CSS
- 📊 Recharts (for charts)

---

## 📂 Project Structure
src/
│
├── components/
│ ├── SummaryCard.jsx
│ ├── TransactionTable.jsx
│ ├── Filters.jsx
│ ├── RoleSwitcher.jsx
│ ├── SpendingChart.jsx
│ ├── LineChart.jsx
│ └── Insights.jsx
│
├── pages/
│ └── Dashboard.jsx
│
├── data/
│ └── mockData.js
│
└── App.jsx

---

## ▶️ How to Run the Project

### 1. Install dependencies
```bash
npm install

---

2. Start development server
   npm run dev
3. Open in browser
    http://localhost:5173

