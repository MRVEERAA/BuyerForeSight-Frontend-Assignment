import { motion } from "framer-motion";

const Skeleton = () => {
  return (
    <div className="p-4 rounded-xl border bg-white/60 dark:bg-gray-800/60 backdrop-blur shadow-sm">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-700 shimmer"></div>

        <div className="flex-1 space-y-2">
          <div className="h-3 w-1/2 bg-gray-300 dark:bg-gray-700 rounded shimmer"></div>
          <div className="h-3 w-1/3 bg-gray-300 dark:bg-gray-700 rounded shimmer"></div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-3 w-full bg-gray-300 dark:bg-gray-700 rounded shimmer"></div>
        <div className="h-3 w-5/6 bg-gray-300 dark:bg-gray-700 rounded shimmer"></div>
      </div>
    </div>
  );
};

export default Skeleton;
