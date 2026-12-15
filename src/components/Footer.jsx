import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-base-200 border-t border-base-300 text-base-content mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3.5">
            <Link to="/" className="flex items-center gap-2.5 group">
              <span className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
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
              <span className="font-display text-xl font-bold tracking-tight">
                Idea<span className="text-primary">Vault</span>
              </span>
            </Link>
            <p className="text-sm text-base-content/70 leading-relaxed">
              An open startup validation hub where founders pitch early concepts, gather structured community feedback, and refine ideas before launch.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-display font-semibold text-base mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm text-base-content/75">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/ideas" className="hover:text-primary transition-colors">
                  Explore Ideas
                </Link>
              </li>
              <li>
                <Link to="/add-idea" className="hover:text-primary transition-colors">
                  Submit an Idea
                </Link>
              </li>
              <li>
                <Link to="/my-interactions" className="hover:text-primary transition-colors">
                  Community Discussions
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display font-semibold text-base mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-base-content/75">
              <li>
                <Link to="/ideas?category=AI" className="hover:text-primary transition-colors">
                  Artificial Intelligence
                </Link>
              </li>
              <li>
                <Link to="/ideas?category=Tech" className="hover:text-primary transition-colors">
                  SaaS &amp; FinTech
                </Link>
              </li>
              <li>
                <Link to="/ideas?category=Health" className="hover:text-primary transition-colors">
                  HealthTech &amp; Wellness
                </Link>
              </li>
              <li>
                <Link to="/ideas?category=Education" className="hover:text-primary transition-colors">
                  EdTech Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info & Social Links */}
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-base mb-4">
              Contact &amp; Connect
            </h3>
            <p className="flex items-center gap-2.5 text-sm text-base-content/75">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <span>support@ideavault.io</span>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-base-content/75">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <span>+880 1711-000000</span>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-base-content/75">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span>Sylhet &amp; Dhaka Innovation Hub</span>
            </p>

            {/* Social Links (Updated X Logo + Personal GitHub & LinkedIn) */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="w-9 h-9 rounded-lg bg-base-300/70 hover:bg-primary hover:text-primary-content flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://github.com/jfoni"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-base-300/70 hover:bg-primary hover:text-primary-content flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/jannatul-ferdous-oni-358440435/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-base-300/70 hover:bg-primary hover:text-primary-content flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-base-300 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-base-content/60">
          <p>© {new Date().getFullYear()} IdeaVault. All rights reserved.</p>
          <p>Empowering founders and builders to validate ideas together.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
