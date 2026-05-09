import { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/", hasDropdown: true },
  { label: "Services", to: "/services", hasDropdown: true },
  { label: "About Us", to: "/#about", hasDropdown: true },
  { label: "Contact", to: "/#contact", hasDropdown: true },
];

export default function Navbar({ isDarkMode = false, onToggleDarkMode }) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();

  const isLoggedIn =
    location.pathname.includes("/dashboard") ||
    location.pathname.includes("/services") ||
    location.pathname.includes("/booking");

  return (
    <header className="bg-white border-b border-[#E8E8E8] sticky top-0 z-50">
      <div className="mx-auto flex w-full max-w-[1296px] items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <img
            src="/Logo.jpg"
            alt="Hair Rap by YOYO"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Nav links — each with dropdown chevron */}
        <nav className="hidden items-center md:flex gap-1">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative group"
              onMouseEnter={() => setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-1 px-4 py-2 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? "text-black"
                      : "text-[var(--text)] hover:text-[var(--accent)]"
                  }`
                }
              >
                {item.label}
                {item.hasDropdown && (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`transition-transform duration-200 ${
                      openDropdown === item.label
                        ? "rotate-180 text-[var(--accent)]"
                        : ""
                    }`}
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                )}
              </NavLink>

              {/* Dropdown Menu */}
              {item.hasDropdown && openDropdown === item.label && (
                <div className="absolute left-0 top-full mt-1 w-48 rounded-[10px] bg-white shadow-[0px_4px_24px_rgba(0,0,0,0.08)] border border-[var(--border)] overflow-hidden fade-up">
                  <div className="py-2">
                    <Link
                      to={`${item.to}/1`}
                      className="block px-5 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface-soft)] hover:text-[var(--accent)] transition-colors"
                    >
                      Sub Menu 1
                    </Link>
                    <Link
                      to={`${item.to}/2`}
                      className="block px-5 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface-soft)] hover:text-[var(--accent)] transition-colors"
                    >
                      Sub Menu 2
                    </Link>
                    <Link
                      to={`${item.to}/3`}
                      className="block px-5 py-2.5 text-[13px] text-[var(--text)] hover:bg-[var(--surface-soft)] hover:text-[var(--accent)] transition-colors"
                    >
                      Sub Menu 3
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-2.5 relative">
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="hidden md:flex flex h-10 items-center gap-2 rounded-full border border-[var(--muted)] px-3 py-2 text-xs font-medium hover:border-[var(--accent)] transition-colors"
            aria-label="Toggle dark mode"
          >
            <span>{isDarkMode ? "🌙" : "☀️"}</span>
            <span>{isDarkMode ? "Dark" : "Light"}</span>
          </button>
          {isLoggedIn ? (
            <>
              {/* Notification Bell */}
              <button className="relative flex h-10 w-10 items-center justify-center rounded-full  hover:bg-[var(--surface-soft)] transition-colors">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                {/* Unread badge */}
                <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[var(--accent)]"></span>
              </button>

              {/* Profile Avatar Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setProfileOpen(true)}
                onMouseLeave={() => setProfileOpen(false)}
              >
                <button className="h-10 w-10 rounded-full overflow-hidden border-2 border-transparent hover:border-[var(--accent)] transition-colors focus:outline-none">
                  <img
                    src="/John Smith.png"
                    alt="Profile"
                    className="h-full w-full object-cover"
                    onError={(e) =>
                      (e.target.src = "https://i.pravatar.cc/40?img=11")
                    }
                  />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-full mt-1 w-48 rounded-[10px] bg-white shadow-[0px_4px_24px_rgba(0,0,0,0.08)] border border-[var(--border)] overflow-hidden fade-up">
                    <div className="py-2">
                      <Link
                        to="/dashboard"
                        className="block px-5 py-2.5 text-[13.5px] text-[var(--text)] hover:bg-[var(--surface-soft)] hover:text-[var(--accent)] transition-colors"
                      >
                        Dashboard
                      </Link>
                      <Link
                        to="/#settings"
                        className="block px-5 py-2.5 text-[13.5px] text-[var(--text)] hover:bg-[var(--surface-soft)] hover:text-[var(--accent)] transition-colors"
                      >
                        Settings
                      </Link>
                      <div className="my-1 border-t border-[var(--border)]"></div>
                      <button className="w-full text-left px-5 py-2.5 text-[13.5px] text-red-500 hover:bg-red-50 transition-colors">
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Login — outlined pill with lock icon */}
              <Link
                to="/login"
                className="flex items-center gap-1.5 rounded-full border border-[var(--muted)] px-5 py-[9px] text-[13px] font-medium text-black hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Login
              </Link>
              {/* Register — filled pink pill with user-plus icon */}
              <Link
                to="/register"
                className="flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 py-[9px] text-[13px] font-medium  hover:bg-[var(--accent-dark)] transition-colors"
                style={{ color: "#ffffff" }}
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="10" cy="7" r="4" />
                  <path d="M19 8v6" />
                  <path d="M22 11h-6" />
                </svg>
                <span className="text-white">Register</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
