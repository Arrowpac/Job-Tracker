import { motion } from "framer-motion";

const StatsCard = ({ title, count, icon, color }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-2xl shadow-sm p-6 flex items-center gap-4 border-l-4 ${color}`}
    >
      <div className="text-4xl">{icon}</div>
      <div>
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <h2 className="text-3xl font-bold text-gray-800">{count}</h2>
      </div>
    </motion.div>
  );
};

export default StatsCard;