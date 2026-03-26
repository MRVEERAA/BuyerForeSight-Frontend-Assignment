import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";

const SearchBar = ({ value, onChange }) => {
  const [focused, setFocused] = useState(false);

  return (
    <div className="w-full flex justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative flex items-center w-full max-w-2xl group transition-all duration-500`}
      >
        <div
          className={`absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-0 transition duration-500 ${
            focused ? "opacity-15" : "group-hover:opacity-5"
          }`}
        />

        <div
          className={`relative flex items-center gap-3 w-full px-5 py-3 rounded-2xl border transition-all duration-300 
          ${
            focused
              ? "border-indigo-500 bg-white dark:bg-gray-900 shadow-[0_0_20px_rgba(99,102,241,0.1)]"
              : "border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl"
          }`}
        >
          <FiSearch
            className={`transition-colors duration-300 ${
              focused ? "text-indigo-500" : "text-gray-400"
            }`}
            size={18}
          />

          <input
            type="text"
            placeholder="Search by name, email or company..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full bg-transparent outline-none text-sm md:text-base font-medium text-gray-700 dark:text-gray-200 placeholder:text-gray-400 dark:placeholder:text-gray-600"
          />

          <AnimatePresence>
            {value && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onChange("")}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-red-500 transition-colors"
              >
                <FiX size={16} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default SearchBar;
