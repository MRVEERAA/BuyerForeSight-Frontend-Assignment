import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { FiChevronDown, FiFilter } from "react-icons/fi";

const SortDropdown = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const options = [
    { label: "Name", value: "name" },
    { label: "Company", value: "company" },
  ];

  const selected = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full md:w-56" ref={dropdownRef}>
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={() => setOpen(!open)}
        className={`w-full flex justify-between items-center px-5 py-3 rounded-2xl 
        border transition-all duration-300 font-medium text-sm
        ${
          open
            ? "border-indigo-500 bg-white dark:bg-gray-900 shadow-lg ring-4 ring-indigo-500/5"
            : "border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <FiFilter
            className={value ? "text-indigo-500" : "text-gray-400"}
            size={16}
          />
          <span className="text-gray-500 dark:text-gray-400 uppercase text-[10px] font-black tracking-widest">
            Sort By:
          </span>
          <span className="text-gray-900 dark:text-gray-100 font-bold tracking-tight">
            {selected ? selected.label : "Select"}
          </span>
        </div>

        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-gray-400"
        >
          <FiChevronDown size={18} />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute mt-3 w-full rounded-2xl border border-gray-100 dark:border-gray-800 
            bg-white dark:bg-gray-950 shadow-[0_10px_40px_rgba(0,0,0,0.1)] overflow-hidden z-[100]"
          >
            <div className="p-1.5 space-y-1">
              {options.map((opt) => {
                const isActive = value === opt.value;
                return (
                  <motion.div
                    key={opt.value}
                    whileHover={{ x: 4 }}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`flex items-center justify-between px-4 py-2.5 text-sm font-semibold rounded-xl cursor-pointer transition-all
                      ${
                        isActive
                          ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
                          : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                      }`}
                  >
                    {opt.label}
                    {isActive && (
                      <motion.div
                        layoutId="active-dot"
                        className="h-1.5 w-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]"
                      />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SortDropdown;
