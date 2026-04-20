import { FaBookmark, FaRegBookmark, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { formatDate, formatSalary, getStatusColor } from "../utils/helpers";
import { getCompanyLogo } from "../services/api";

const JobCard = ({ app, onDelete, onBookmark }) => {
  const navigate = useNavigate();

  const logo = getCompanyLogo(app.company);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-4"
    >
      {/* Top Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt={app.company}
            className="w-10 h-10 rounded-full object-contain border border-gray-100"
          />
          <div>
            <h3 className="font-semibold text-gray-800">{app.company}</h3>
            <p className="text-sm text-gray-500">{app.role}</p>
          </div>
        </div>
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(app.status)}`}
        >
          {app.status}
        </span>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-2 text-sm text-gray-500">
        <p>📍 {app.location}</p>
        <p>💰 {formatSalary(app.salary)}</p>
        <p>🗓 Applied: {formatDate(app.appliedDate)}</p>
        <p>🏢 {app.platform}</p>
      </div>

      {/* Notes */}
      {app.notes && (
        <p className="text-xs text-gray-400 italic border-t pt-2">
          📝 {app.notes}
        </p>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between border-t pt-3">
        <button
          onClick={() => onBookmark(app.id)}
          className="text-yellow-500 hover:text-yellow-600 transition"
        >
          {app.bookmarked ? <FaBookmark /> : <FaRegBookmark />}
        </button>
        <div className="flex gap-3">
          <button
            onClick={() => navigate(`/applications/${app.id}`)}
            className="text-blue-500 hover:text-blue-600 transition"
          >
            <FaEdit />
          </button>
          <button
            onClick={() => onDelete(app.id)}
            className="text-red-500 hover:text-red-600 transition"
          >
            <FaTrash />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default JobCard;
