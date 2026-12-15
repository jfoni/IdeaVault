import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const MainLayout = () => {
  useDocumentTitle();
  const { user, logoutUser } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      <Navbar user={user} onLogout={logoutUser} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <Footer />
      <Toaster position="top-right" />
    </div>
  );
};

export default MainLayout;
