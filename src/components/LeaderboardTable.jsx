import React from 'react';
import { Medal } from 'lucide-react';

/**
 * Reusable table for statistics rankings
 * @param {Array} data - Array of ranking objects
 * @param {string} statLabel - Label for the statistic column
 * @param {string} statKey - Key in data object for the statistic
 */
const LeaderboardTable = ({ data, statLabel, statKey }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-100 dark:border-gray-800 text-left">
            <th className="py-4 px-4 text-xs font-bold text-gray-400 uppercase">Rank</th>
            <th className="py-4 px-4 text-xs font-bold text-gray-400 uppercase">Player</th>
            <th className="py-4 px-4 text-xs font-bold text-gray-400 uppercase">Team</th>
            <th className="py-4 px-4 text-xs font-bold text-gray-400 uppercase text-right">{statLabel}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
          {data.map((item, index) => (
            <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
              <td className="py-4 px-4">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900 dark:text-white">{index + 1}</span>
                  {index < 3 && (
                    <Medal size={16} className={
                      index === 0 ? "text-yellow-500" : 
                      index === 1 ? "text-gray-400" : 
                      "text-orange-400"
                    } />
                  )}
                </div>
              </td>
              <td className="py-4 px-4">
                <span className="font-semibold text-gray-800 dark:text-gray-200">{item.player || item.name}</span>
              </td>
              <td className="py-4 px-4">
                <span className="text-xs px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-bold">
                  {item.team}
                </span>
              </td>
              <td className="py-4 px-4 text-right">
                <span className="font-bold text-gray-900 dark:text-white">
                  {item[statKey] || item.stats?.[statKey]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeaderboardTable;
