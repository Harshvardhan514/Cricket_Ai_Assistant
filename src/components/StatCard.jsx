import React from 'react';

/**
 * Reusable metric card for displaying stats
 * @param {string} title - The metric title
 * @param {string|number} value - The metric value
 * @param {React.ReactNode} icon - Lucide icon component
 * @param {string} color - Tailwind text color class
 */
const StatCard = ({ title, value, icon, color = "text-blue-600" }) => {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm flex items-center gap-4">
      <div className={`p-3 rounded-lg bg-gray-50 dark:bg-gray-800 ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{value}</h3>
      </div>
    </div>
  );
};

export default StatCard;
