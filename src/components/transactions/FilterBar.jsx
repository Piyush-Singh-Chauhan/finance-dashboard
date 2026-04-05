import useFinanceStore from "../../store/useFinanceStore";

const FilterBar = ({ darkMode }) => {
  const { search, setSearch, filterType, setFilterType } =
    useFinanceStore();

  return (
    <div className={`mb-6 flex flex-col gap-4 rounded-2xl p-4 shadow-sm md:flex-row ${darkMode ? "bg-slate-800" : "bg-white"}`}>
      <input
        type="text"
        placeholder="Search by category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={`flex-1 rounded-xl border px-4 py-2 outline-none ${
          darkMode 
            ? "bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500" 
            : "bg-white border-slate-200 text-slate-800 placeholder-slate-500 focus:border-blue-500"
        }`}
      />

      <select
        value={filterType}
        onChange={(e) => setFilterType(e.target.value)}
        className={`rounded-xl border px-4 py-2 ${
          darkMode 
            ? "bg-slate-700 border-slate-600 text-white focus:border-blue-500" 
            : "bg-white border-slate-200 text-slate-800 focus:border-blue-500"
        }`}
      >
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
    </div>
  );
};

export default FilterBar;