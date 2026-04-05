import { motion } from "framer-motion";

const SummaryCard = ({ title, value, color, darkMode }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`rounded-2xl p-5 shadow-sm ${
        darkMode ? "bg-slate-800" : "bg-white"
      }`}
    >
      <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{title}</p>
      <h2 className={`mt-2 text-2xl font-bold ${color}`}>{value}</h2>
    </motion.div>
  );
};

export default SummaryCard;