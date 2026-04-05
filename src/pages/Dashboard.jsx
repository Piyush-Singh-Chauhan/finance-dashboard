import { useMemo, useState, useEffect } from "react";
import Navbar from "../components/shared/Navbar.jsx"
import SummaryCard from "../components/dashboard/SummaryCard.jsx";
import BalanceChart from "../components/dashboard/BalanceChart.jsx";
import SpendingPieChart from "../components/dashboard/SpendingPieChart.jsx";
import InsightsPanel from "../components/dashboard/InsightsPanel.jsx";
import useFinanceStore from "../store/useFinanceStore";
import FilterBar from "../components/transactions/FilterBar";
import TransactionTable from "../components/transactions/TransactionTable";

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });
  const { transactions } = useFinanceStore();

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  const summary = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((acc, curr) => acc + curr.amount, 0);

    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, curr) => acc + curr.amount, 0);

    return {
      income,
      expenses,
      balance: income - expenses,
      savingsRate:
        income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : 0,
    };
  }, [transactions]);

  return (
    <div
      className={`min-h-screen p-6 transition-all duration-300 ${
        darkMode ? "bg-slate-900 text-white" : "bg-slate-50"
      }`}
    >
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Balance"
          value={`₹${summary.balance.toLocaleString()}`}
          color="text-blue-600"
          darkMode={darkMode}
        />
        <SummaryCard
          title="Income"
          value={`₹${summary.income.toLocaleString()}`}
          color="text-green-600"
          darkMode={darkMode}
        />
        <SummaryCard
          title="Expenses"
          value={`₹${summary.expenses.toLocaleString()}`}
          color="text-red-600"
          darkMode={darkMode}
        />
        <SummaryCard
          title="Savings Rate"
          value={`${summary.savingsRate}%`}
          color="text-purple-600"
          darkMode={darkMode}
        />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <BalanceChart darkMode={darkMode} />
        <SpendingPieChart darkMode={darkMode} />       
      </div>
      <div className="mt-6">
        <InsightsPanel darkMode={darkMode} />   
        <p className={darkMode ? "text-slate-400" : "text-slate-600"}>Spending trend is stable compared to recent entries.</p>
      </div>
      <div className="mt-8">
  <h2 className={`mb-4 text-xl font-semibold ${darkMode ? "text-white" : "text-slate-800"}`}>Transactions</h2>
  <FilterBar darkMode={darkMode} />
  <TransactionTable darkMode={darkMode} />
</div>
    </div>
  );
};

export default Dashboard;