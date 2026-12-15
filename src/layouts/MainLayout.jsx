import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DynamicTitle from "../components/DynamicTitle";

const MainLayout = ({ user = null, onLogout = () => {} }) => {
  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      <DynamicTitle />
      <Navbar user={user} onLogout={onLogout} />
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
