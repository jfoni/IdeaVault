import { Outlet } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DynamicTitle from "../components/DynamicTitle";
import { useAuth } from "../context/AuthContext";

const MainLayout = () => {
  const { user, logoutUser } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success("Logged out");
    } catch (err) {
      toast.error(err?.message || "Failed to log out");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      <DynamicTitle />
      <Navbar user={user} onLogout={handleLogout} />
      <main
        id="main-content"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
