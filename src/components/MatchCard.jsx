import React from 'react';

/**
 * Card for individual match results or upcoming fixtures
 * @param {Object} match - Match data object
 */
const MatchCard = ({ match }) => {
  const { team1, team2, score1, score2, result, date, status } = match;

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{status}</span>
        <span className="text-xs text-gray-400">{date}</span>
      </div>
      <div className="space-y-2 mb-3">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-gray-800 dark:text-gray-100">{team1}</span>
          <span className="font-bold text-gray-900 dark:text-white">{score1 || '-'}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-semibold text-gray-800 dark:text-gray-100">{team2}</span>
          <span className="font-bold text-gray-900 dark:text-white">{score2 || '-'}</span>
        </div>
      </div>
      <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">{result}</p>
      </div>
    </div>
  );
};

export default MatchCard;
