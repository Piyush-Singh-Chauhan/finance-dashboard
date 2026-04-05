import useFinanceStore from "../../store/useFinanceStore";

const TransactionTable = ({ darkMode }) => {
  const {
    transactions,
    search,
    filterType,
    role,
    deleteTransaction,
  } = useFinanceStore();

  const filteredTransactions = transactions
    .filter((item) =>
      item.category.toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) =>
      filterType === "all" ? true : item.type === filterType
    )
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  if (!filteredTransactions.length) {
    return (
      <div className={`rounded-2xl p-8 text-center shadow-sm ${darkMode ? "bg-slate-800" : "bg-white"}`}>
        <p className={darkMode ? "text-slate-400" : "text-slate-500"}>
          No transactions found for current filters.
        </p>
      </div>
    );
  }

  return (
    <div className={`overflow-x-auto rounded-2xl shadow-sm ${darkMode ? "bg-slate-800" : "bg-white"}`}>
      <table className="w-full min-w-[600px]">
        <thead className={`border-b ${darkMode ? "border-slate-700 bg-slate-700" : "border-slate-200 bg-slate-50"}`}>
          <tr>
            <th className={`px-4 py-3 text-left ${darkMode ? "text-slate-200" : "text-slate-700"}`}>Date</th>
            <th className={`px-4 py-3 text-left ${darkMode ? "text-slate-200" : "text-slate-700"}`}>Category</th>
            <th className={`px-4 py-3 text-left ${darkMode ? "text-slate-200" : "text-slate-700"}`}>Amount</th>
            <th className={`px-4 py-3 text-left ${darkMode ? "text-slate-200" : "text-slate-700"}`}>Type</th>
            {role === "admin" && (
              <th className={`px-4 py-3 text-left ${darkMode ? "text-slate-200" : "text-slate-700"}`}>Action</th>
            )}
          </tr>
        </thead>

        <tbody>
          {filteredTransactions.map((item) => (
            <tr key={item.id} className={`border-b ${darkMode ? "border-slate-700" : "border-slate-200"}`}>
              <td className={`px-4 py-3 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{item.date}</td>
              <td className={`px-4 py-3 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{item.category}</td>
              <td className={`px-4 py-3 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>₹{item.amount}</td>
              <td className={`px-4 py-3 capitalize ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{item.type}</td>

              {role === "admin" && (
                <td className="px-4 py-3">
                  <button
                    onClick={() => deleteTransaction(item.id)}
                    className="rounded-lg bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;