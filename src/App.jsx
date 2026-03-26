import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import UserDetail from "./pages/UserDetail";
import Navbar from "./components/Navbar";
import PageWrapper from "./components/PageWrapper";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition">
      <Navbar />

      <PageWrapper>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/user/:id" element={<UserDetail />} />
        </Routes>
      </PageWrapper>
    </div>
  );
}

export default App;
