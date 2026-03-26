import { useState } from "react";
import { useApp } from "../context/AppContext";
import { useUsers } from "../hooks/useUsers";
import { useDebounce } from "../hooks/useDebounce";

import UserCard from "../components/UserCard";
import Skeleton from "../components/Skeleton";
import SearchBar from "../components/SearchBar";
import SortDropdown from "../components/SortDropdown";
import PageWrapper from "../components/PageWrapper";

import { FiStar } from "react-icons/fi";

const Dashboard = () => {
  const { favorites, favoritesLoaded } = useApp();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [showFav, setShowFav] = useState(false);

  const debouncedSearch = useDebounce(search, 500);
  const { users, loading, error } = useUsers();

  if (!favoritesLoaded) return null;

  const filteredUsers = users
    ?.filter((user) =>
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
    )
    .filter((user) => (showFav ? favorites.includes(user.id) : true))
    .sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "company")
        return a.company.name.localeCompare(b.company.name);
      return 0;
    });

  return (
    <PageWrapper>
      <div className="p-6 md:p-10 max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-8">
          User Dashboard
        </h1>

        <div className="flex justify-center mb-6">
          <div className="w-full md:w-1/2">
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>

        <div className="flex justify-end gap-3 mb-8 flex-wrap">
          <SortDropdown value={sort} onChange={setSort} />
          <button
            onClick={() => setShowFav(!showFav)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all shadow hover:shadow-lg ${
              showFav
                ? "bg-yellow-400 text-black"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
            }`}
          >
            <FiStar className="text-lg" />
            {showFav ? "Showing Favorites" : "Show Favorites"}
          </button>
        </div>

        {error && (
          <div className="text-red-500 text-center mb-4">
            Failed to load users 😢
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} />
            ))}
          </div>
        ) : filteredUsers?.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">No users found</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  );
};

export default Dashboard;
