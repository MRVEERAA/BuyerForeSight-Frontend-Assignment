# 🚀 BuyerForeSight Dash

> **A premium, high-performance User Analytics Dashboard.** Built with a modern SaaS aesthetic, featuring glassmorphic UI elements, persistent state management, and fluid motion design.

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

---

## ✨ Key Features

* **💎 Modern SaaS UI:** Clean, glassmorphic design system using Tailwind CSS and backdrop-blur effects.
* **🌓 Adaptive Theming:** Seamless Dark/Light mode switching with persistent state via `localStorage`.
* **🔍 Advanced Filtering:** Real-time search and sophisticated sorting by company or name.
* **🎭 Smooth Orchestration:** Fluid page transitions and micro-interactions powered by Framer Motion.
* **📱 Fully Responsive:** Desktop-first design that scales perfectly down to mobile.
* **⭐ Favorites System:** Persistent user bookmarking using React Context API.

---

## 🛠️ Tech Stack

| Layer          | Technology                  |
| :------------- | :-------------------------- |
| **Frontend** | React 18 (Vite)             |
| **Styling** | Tailwind CSS                |
| **Animations** | Framer Motion               |
| **Icons** | React Icons (Feather / Hi)  |
| **Routing** | React Router Dom v6         |
| **State** | React Context API           |

---

## 🚀 Getting Started

### Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/buyerforesight-frontend.git](https://github.com/YOUR_USERNAME/buyerforesight-frontend.git)
    cd buyerforesight-frontend
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

---

## 📁 Project Structure

```text
src/
├── components/      # Reusable UI (UserCard, SearchBar, Navbar)
├── context/         # AppContext (Theme & Favorites logic)
├── hooks/           # Custom data fetching hooks
├── pages/           # Dashboard & UserDetail views
└── utils/           # Formatting & Helper functions
```

🛡️ Best Practices & Optimization
Lazy Initializers: useState is initialized from localStorage synchronously to prevent "theme flickering" on page refresh.

Fast Refresh Compliance: Context and Hooks are separated to ensure high-speed Hot Module Replacement (HMR) in Vite.

Performance: Implemented AnimatePresence for smooth mounting/unmounting of UI elements without layout shifts.

👨‍💻 Author
VASANTHAKUMAR DURAIRAJ

PortFolio : https://veeraa-web.vercel.app/

LinkedIn: https://www.linkedin.com/in/vasanthakumar-durairaj/
