import { Moon, Sun } from "lucide-react";
import useFinanceStore from "../../store/useFinanceStore";

const Navbar = ({ darkMode, setDarkMode }) => {
  const { role, setRole } = useFinanceStore();

  return (
    <div className={`mb-8 flex flex-col gap-4 rounded-2xl p-4 shadow-sm md:flex-row md:items-center md:justify-between ${
      darkMode ? "bg-slate-800" : "bg-white"
    }`}>
      <div>
        <h1 className={`text-2xl font-bold ${darkMode ? "text-white" : "text-slate-800"}`}>
          Finance Dashboard
        </h1>
        <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
          Track your income and expenses easily
        </p>
      </div>

      <div className="flex items-center gap-3">
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className={`rounded-xl border px-4 py-2 outline-none ${
            darkMode 
              ? "bg-slate-700 border-slate-600 text-white" 
              : "bg-white border-slate-200 text-slate-800"
          }`}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`rounded-xl border p-2 ${
            darkMode 
              ? "bg-slate-700 border-slate-600 text-yellow-400 hover:bg-slate-600" 
              : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </div>
  );
};

export default Navbar;