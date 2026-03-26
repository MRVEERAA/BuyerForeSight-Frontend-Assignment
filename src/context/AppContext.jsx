import { createContext, useContext, useState, useEffect } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const [favorites, setFavorites] = useState([]);
  const [favoritesLoaded, setFavoritesLoaded] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);
  }, []);

  // Save theme and toggle dark class
  useEffect(() => {
    localStorage.setItem("theme", theme);
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
  }, [theme]);

  // Load favorites
  useEffect(() => {
    const savedFav = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(savedFav.map((id) => Number(id)));
    setFavoritesLoaded(true);
  }, []);

  // Save favorites whenever they change
  const saveFavorites = (newFav) => {
    setFavorites(newFav);
    localStorage.setItem("favorites", JSON.stringify(newFav));
  };

  // Toggle favorite
  const toggleFavorite = (id) => {
    saveFavorites(
      favorites.includes(id)
        ? favorites.filter((item) => item !== id)
        : [...favorites, id],
    );
  };

  return (
    <AppContext.Provider
      value={{ theme, setTheme, favorites, toggleFavorite, favoritesLoaded }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
