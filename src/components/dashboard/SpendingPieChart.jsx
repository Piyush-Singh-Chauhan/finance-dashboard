import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from "recharts";
import useFinanceStore from "../../store/useFinanceStore";

const SpendingPieChart = ({ darkMode }) => {
  const { transactions } = useFinanceStore();

  const expenseMap = {};

  transactions
    .filter((item) => item.type === "expense")
    .forEach((item) => {
      expenseMap[item.category] =
        (expenseMap[item.category] || 0) + item.amount;
    });

  const data = Object.entries(expenseMap).map(([name, value]) => ({
    name,
    value,
  }));

  const colors = ["#3b82f6", "#ef4444", "#22c55e", "#a855f7"];

  return (
    <div className={`rounded-2xl p-5 shadow-sm ${darkMode ? "bg-slate-800" : "bg-white"}`}>
      <h2 className={`mb-4 text-lg font-semibold ${darkMode ? "text-white" : "text-slate-800"}`}>Spending Breakdown</h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" outerRadius={110} label={{ fill: darkMode ? "#fff" : "#000" }}>
              {data.map((_, index) => (
                <Cell key={index} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: darkMode ? "#1e293b" : "#fff",
                border: `1px solid ${darkMode ? "#334155" : "#e2e8f0"}`,
                color: darkMode ? "#fff" : "#000"
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SpendingPieChart;