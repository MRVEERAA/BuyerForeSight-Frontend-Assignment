import { motion } from "framer-motion";
import { useApp } from "../context/AppContext";
import { Link } from "react-router-dom";
import {
  FiMail,
  FiPhone,
  FiArrowRight,
  FiStar,
  FiMapPin,
} from "react-icons/fi";
import { HiOutlineOfficeBuilding } from "react-icons/hi";

const UserCard = ({ user }) => {
  const { favorites, toggleFavorite } = useApp();
  const isFav = favorites.includes(user.id);

  const getInitials = (name) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative p-5 rounded-2xl bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-bold text-lg border border-indigo-100/50 dark:border-indigo-500/20">
            {getInitials(user.name)}
          </div>
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white tracking-tight leading-tight">
              {user.name}
            </h2>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
              @{user.username.toLowerCase()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800/30">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-bold text-green-600 dark:text-green-500 uppercase tracking-wider">
            Active
          </span>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
          <div className="p-1.5 rounded-md bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
            <FiMail size={14} className="text-gray-400" />
          </div>
          <span className="truncate font-medium">{user.email}</span>
        </div>

        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
          <div className="p-1.5 rounded-md bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
            <HiOutlineOfficeBuilding size={14} className="text-gray-400" />
          </div>
          <span className="truncate font-semibold text-gray-800 dark:text-gray-200">
            {user.company.name}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
        <Link
          to={`/user/${user.id}`}
          className="group/btn flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 transition-colors"
        >
          View Profile
          <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>

        <button
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(user.id);
          }}
          className={`p-2 rounded-lg transition-all ${
            isFav
              ? "bg-yellow-50 dark:bg-yellow-900/20 text-yellow-500 border border-yellow-100 dark:border-yellow-800/50 shadow-sm"
              : "text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
          }`}
        >
          <FiStar size={18} fill={isFav ? "currentColor" : "none"} />
        </button>
      </div>
    </motion.div>
  );
};

export default UserCard;
