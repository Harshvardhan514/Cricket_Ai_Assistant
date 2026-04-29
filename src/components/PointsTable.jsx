import React from 'react';

/**
 * Live standings table component
 * @param {Array} teams - Array of team objects with stats
 * @param {boolean} highlight - Whether to highlight playoff/danger zones
 */
const PointsTable = ({ teams, highlight = true }) => {
  const sortedTeams = [...teams].sort((a, b) => b.stats.pts - a.stats.pts || b.stats.nrr - a.stats.nrr);

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 text-left">
            <th className="py-3 px-4 font-bold text-gray-500">Rank</th>
            <th className="py-3 px-4 font-bold text-gray-500">Team</th>
            <th className="py-3 px-4 font-bold text-gray-500 text-center">M</th>
            <th className="py-3 px-4 font-bold text-gray-500 text-center">W</th>
            <th className="py-3 px-4 font-bold text-gray-500 text-center">L</th>
            <th className="py-3 px-4 font-bold text-gray-500 text-center">Pts</th>
            <th className="py-3 px-4 font-bold text-gray-500 text-right">NRR</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
          {sortedTeams.map((team, index) => {
            let zoneClass = "";
            if (highlight) {
              if (index < 4) zoneClass = "playoff-zone";
              else if (index < 6) zoneClass = "warning-zone";
            }

            return (
              <tr key={team.id} className={`${zoneClass} hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors`}>
                <td className="py-3 px-4 font-bold">{index + 1}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${team.color}`}></div>
                    <span className="font-semibold">{team.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-center">{team.stats.matches}</td>
                <td className="py-3 px-4 text-center">{team.stats.wins}</td>
                <td className="py-3 px-4 text-center">{team.stats.losses}</td>
                <td className="py-3 px-4 text-center font-bold">{team.stats.pts}</td>
                <td className={`py-3 px-4 text-right font-medium ${team.stats.nrr >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {team.stats.nrr > 0 ? '+' : ''}{team.stats.nrr.toFixed(3)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PointsTable;
