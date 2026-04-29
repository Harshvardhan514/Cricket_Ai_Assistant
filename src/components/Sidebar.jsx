import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  User, 
  Table2, 
  BarChart3, 
  MessageSquareQuote,
  Info
} from 'lucide-react';

/**
 * Left navigation sidebar
 */
const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Teams', path: '/teams', icon: <Users size={20} /> },
    { name: 'Players', path: '/players', icon: <User size={20} /> },
    { name: 'Points Table', path: '/points-table', icon: <Table2 size={20} /> },
    { name: 'Leaderboards', path: '/leaderboards', icon: <BarChart3 size={20} /> },
    { name: 'Ask CricketGPT', path: '/ask', icon: <MessageSquareQuote size={20} /> },
  ];

  return (
    <aside className="w-64 hidden lg:flex flex-col border-r border-gray-200 dark:border-gray-800 h-[calc(100vh-64px)] sticky top-16 bg-white dark:bg-gray-950">
      <div className="flex-1 py-6 px-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
              ${isActive 
                ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' 
                : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-900'}
            `}
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </div>
      
      <div className="p-4 border-t border-gray-100 dark:border-gray-800">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-4 text-white">
          <p className="text-xs font-semibold uppercase opacity-80 mb-1">Fan Level 4</p>
          <p className="text-sm font-bold mb-3">Unlock Daily Trivia</p>
          <div className="w-full bg-white/20 rounded-full h-1.5 mb-2">
            <div className="bg-white h-full rounded-full w-3/4"></div>
          </div>
          <p className="text-[10px] text-right">750/1000 XP</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
