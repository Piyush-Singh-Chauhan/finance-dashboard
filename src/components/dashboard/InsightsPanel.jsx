import useFinanceStore from "../../store/useFinanceStore";

const InsightsPanel = ({ darkMode }) => {
  const { transactions } = useFinanceStore();

  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryTotals = {};
  expenses.forEach((item) => {
    categoryTotals[item.category] =
      (categoryTotals[item.category] || 0) + item.amount;
  });

  const highestCategory =
    Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0] || [];

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const avgSpend = expenses.length
    ? Math.round(totalExpense / expenses.length)
    : 0;

  return (
    <div className={`rounded-2xl p-5 shadow-sm ${darkMode ? "bg-slate-800" : "bg-white"}`}>
      <h2 className={`mb-4 text-lg font-semibold ${darkMode ? "text-white" : "text-slate-800"}`}>Smart Insights</h2>

      <div className={`space-y-3 text-sm ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
        <p>💡 Highest spending category: {highestCategory[0] || "N/A"}</p>
        <p>💡 Total monthly expenses: ₹{totalExpense.toLocaleString()}</p>
        <p>💡 Average spend per transaction: ₹{avgSpend}</p>
      </div>
    </div>
  );
};

export default InsightsPanel;