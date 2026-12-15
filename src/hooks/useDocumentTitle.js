import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_TITLES = {
  "/": "IdeaVault — Validate Startup Ideas Early",
  "/ideas": "Explore Ideas | IdeaVault",
  "/add-idea": "Add Idea | IdeaVault",
  "/my-ideas": "My Ideas | IdeaVault",
  "/my-interactions": "My Interactions | IdeaVault",
  "/profile": "Profile Management | IdeaVault",
  "/login": "Login | IdeaVault",
  "/register": "Register | IdeaVault",
};

export function useDocumentTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname.startsWith("/ideas/")) {
      document.title = "Idea Details | IdeaVault";
      return;
    }

    document.title = ROUTE_TITLES[pathname] || "404 Not Found | IdeaVault";
  }, [pathname]);
}
