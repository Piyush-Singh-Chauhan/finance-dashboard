import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import useFinanceStore from "../../store/useFinanceStore";

const BalanceChart = ({ darkMode }) => {
  const { transactions } = useFinanceStore();

  const chartData = transactions.map((item, index) => ({
    date: item.date.slice(5),
    balance:
      transactions
        .slice(0, index + 1)
        .reduce(
          (acc, curr) =>
            curr.type === "income"
              ? acc + curr.amount
              : acc - curr.amount,
          0
        ),
  }));

  return (
    <div className={`rounded-2xl p-5 shadow-sm ${darkMode ? "bg-slate-800" : "bg-white"}`}>
      <h2 className={`mb-4 text-lg font-semibold ${darkMode ? "text-white" : "text-slate-800"}`}>Balance Trend</h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#334155" : "#e2e8f0"} />
            <XAxis dataKey="date" stroke={darkMode ? "#94a3b8" : "#64748b"} />
            <YAxis stroke={darkMode ? "#94a3b8" : "#64748b"} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: darkMode ? "#1e293b" : "#fff",
                border: `1px solid ${darkMode ? "#334155" : "#e2e8f0"}`,
                color: darkMode ? "#fff" : "#000"
              }}
            />
            <Line type="monotone" dataKey="balance" strokeWidth={3} stroke="#3b82f6" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BalanceChart;