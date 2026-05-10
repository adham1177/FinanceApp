import React, { useState } from "react";
import "./Navbar.css";
import { Link } from "react-router";
import { useAuth } from "../../Context/useAuth";
import { useTheme } from "../../Context/useTheme";

interface Props {}

const Navbar = (props: Props) => {
  const { isLoggedIn, user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative container mx-auto p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-10">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-extrabold tracking-tight text-darkBlue dark:text-blue-400">
              Bourse<span className="text-lightGreen">.</span>
            </span>
          </Link>
          <div className="hidden md:flex font-bold space-x-6">
            <Link to="/explore" className="text-gray-700 dark:text-gray-300 hover:text-darkBlue dark:hover:text-blue-400 transition-colors">
              Explore
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {isLoggedIn() ? (
            <div className="hidden md:flex items-center space-x-6">
              <span className="text-gray-600 dark:text-gray-400">Welcome, <span className="font-semibold dark:text-gray-200">{user?.userName}</span></span>
              <button
                onClick={logout}
                className="px-6 py-2.5 font-bold rounded-lg text-white bg-lightGreen hover:opacity-80 transition-opacity"
              >
                Log Out
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center space-x-4">
              <Link to="/login" className="px-4 py-2.5 font-medium text-gray-700 dark:text-gray-300 hover:text-darkBlue dark:hover:text-blue-400 transition-colors">
                Login
              </Link>
              <Link
                to="/register"
                className="px-6 py-2.5 font-bold rounded-lg text-white bg-lightGreen hover:opacity-80 transition-opacity"
              >
                Sign Up
              </Link>
            </div>
          )}

          <button
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`block w-6 h-0.5 bg-gray-700 dark:bg-gray-300 transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-700 dark:bg-gray-300 transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-gray-700 dark:bg-gray-300 transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t dark:border-gray-700 pt-4 space-y-3">
          <Link
            to="/explore"
            className="block font-bold text-gray-700 dark:text-gray-300 hover:text-darkBlue"
            onClick={() => setMenuOpen(false)}
          >
            Explore
          </Link>
          {isLoggedIn() ? (
            <>
              <span className="block text-gray-600 dark:text-gray-400">Welcome, {user?.userName}</span>
              <button
                onClick={() => { logout(); setMenuOpen(false); }}
                className="w-full text-left font-bold text-red-500"
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="block font-medium text-gray-700 dark:text-gray-300" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" className="block font-bold text-lightGreen" onClick={() => setMenuOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
