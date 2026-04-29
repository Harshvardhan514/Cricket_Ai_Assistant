import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, Trophy, Search } from 'lucide-react';
import { useIPL } from '../context/IPLContext';

/**
 * Top navigation bar with branding and theme toggle
 */
const Navbar = () => {
  const { theme, toggleTheme } = useIPL();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform">
            <Trophy size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">
            IPL <span className="text-blue-600">2026</span> AI
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-900 rounded-full px-4 py-1.5 border border-transparent focus-within:border-blue-500 transition-all">
            <Search size={16} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Search players, teams..." 
              className="bg-transparent border-none outline-none text-sm ml-2 w-48 text-gray-700 dark:text-gray-200"
            />
          </div>

          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400 transition-colors"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
