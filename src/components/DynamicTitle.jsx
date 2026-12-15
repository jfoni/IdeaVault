import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_TITLES = {
  "/": "Home | IdeaVault",
  "/ideas": "Explore Ideas | IdeaVault",
  "/add-idea": "Add Idea | IdeaVault",
  "/my-ideas": "My Ideas | IdeaVault",
  "/my-interactions": "My Interactions | IdeaVault",
  "/profile": "Profile Management | IdeaVault",
  "/login": "Login | IdeaVault",
  "/register": "Register | IdeaVault",
};

const DynamicTitle = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname.startsWith("/ideas/")) {
      document.title = "Idea Details | IdeaVault";
    } else {
      document.title = ROUTE_TITLES[pathname] || "Page Not Found | IdeaVault";
    }
  }, [pathname]);

  return null;
};

export default DynamicTitle;
