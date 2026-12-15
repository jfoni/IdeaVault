import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Sun, Moon, Menu, X, UserCog, LogOut } from "lucide-react";

const Navbar = ({ user = null, onLogout = () => {} }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("ideavault-theme") || "ideavault_light";
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("ideavault-theme", theme);
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme((prevTheme) =>
      prevTheme === "ideavault_light" ? "ideavault_dark" : "ideavault_light"
    );
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navItemClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-primary text-primary-content"
        : "text-base-content/80 hover:text-primary hover:bg-base-200"
    }`;

  const renderNavLinks = () => (
    <>
      <li>
        <NavLink to="/" end className={navItemClass} onClick={closeMobileMenu}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/ideas" className={navItemClass} onClick={closeMobileMenu}>
          Ideas
        </NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink to="/add-idea" className={navItemClass} onClick={closeMobileMenu}>
              Add Idea
            </NavLink>
          </li>
          <li>
            <NavLink to="/my-ideas" className={navItemClass} onClick={closeMobileMenu}>
              My Ideas
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/my-interactions"
              className={navItemClass}
              onClick={closeMobileMenu}
            >
              My Interactions
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  const renderHumanSilhouette = () => (
    <span className="w-full h-full rounded-full bg-primary/15 flex items-center justify-center text-primary">
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-3.314 3.582-6 8-6s8 2.686 8 6v1H4v-1z" />
      </svg>
    </span>
  );

  return (
    <header className="sticky top-0 z-50 bg-base-100/90 backdrop-blur-md border-b border-base-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand Name */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-2.5 group"
          >
            <span className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-content transition-colors">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 18h6" />
                <path d="M10 22h4" />
                <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
              </svg>
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-base-content">
              Idea<span className="text-primary">Vault</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1">{renderNavLinks()}</ul>
          </nav>

          {/* Right Side: Theme Toggle + Auth / User Dropdown + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleThemeToggle}
              aria-label="Toggle color theme"
              title={
                theme === "ideavault_light"
                  ? "Switch to Dark Mode"
                  : "Switch to Light Mode"
              }
              className="btn btn-ghost btn-sm btn-circle border border-base-300"
            >
              {theme === "ideavault_light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-secondary" />
              )}
            </button>

            {user ? (
              <div className="dropdown dropdown-end">
                <button
                  type="button"
                  tabIndex={0}
                  className="btn btn-ghost btn-circle ring-2 ring-primary/35 hover:ring-primary overflow-hidden bg-base-200 p-0.5"
                  aria-label="Open user menu"
                >
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || "User avatar"}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    renderHumanSilhouette()
                  )}
                </button>

                <ul
                  tabIndex={0}
                  className="dropdown-content menu menu-sm z-[60] mt-3 w-60 rounded-2xl bg-base-200 border border-base-300 p-2.5 shadow-xl space-y-1"
                >
                  <li className="px-3 py-2 border-b border-base-300 pointer-events-none">
                    <p className="font-display font-semibold text-sm text-base-content truncate">
                      {user.displayName || "IdeaVault Member"}
                    </p>
                    <p className="text-xs text-base-content/65 truncate">
                      {user.email || "member@ideavault.io"}
                    </p>
                  </li>
                  <li>
                    <Link
                      to="/profile"
                      className="flex items-center gap-2.5 py-2.5 rounded-lg hover:bg-base-300"
                    >
                      <UserCog className="w-4 h-4 text-primary" />
                      <span>Profile Management</span>
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onLogout}
                      className="flex items-center gap-2.5 py-2.5 rounded-lg text-error hover:bg-error/10"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className="btn btn-ghost btn-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn btn-primary btn-sm rounded-lg font-medium"
                >
                  Register
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
              className="btn btn-ghost btn-sm btn-square lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-base-100 border-b border-base-300 px-4 pt-2 pb-4 space-y-3">
          <ul className="flex flex-col gap-1">{renderNavLinks()}</ul>

          {!user && (
            <div className="pt-3 border-t border-base-300 flex items-center gap-2">
              <Link
                to="/login"
                onClick={closeMobileMenu}
                className="btn btn-outline btn-sm flex-1"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={closeMobileMenu}
                className="btn btn-primary btn-sm flex-1"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
