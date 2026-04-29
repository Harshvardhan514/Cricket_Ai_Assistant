import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, ArrowRight } from 'lucide-react';

/**
 * Summary card for a team in the grid view
 * @param {Object} team - Team data object
 */
const TeamCard = ({ team }) => {
  const { id, name, shortName, captain, color, stats } = team;

  return (
    <Link 
      to={`/teams/${id}`}
      className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all"
    >
      <div className={`h-24 ${color} relative flex items-center justify-center`}>
        <span className="text-4xl font-black text-white/30 tracking-tighter uppercase">{shortName}</span>
        <div className="absolute -bottom-6 right-6 bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 group-hover:-translate-y-1 transition-transform">
          <Trophy className="text-blue-600" size={24} />
        </div>
      </div>
      <div className="p-6 pt-8">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1">{name}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Captain: <span className="font-semibold">{captain}</span></p>
        
        <div className="flex justify-between items-center text-sm">
          <div className="flex gap-4">
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold">Wins</p>
              <p className="font-bold text-gray-900 dark:text-white">{stats.wins}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase font-bold">Points</p>
              <p className="font-bold text-blue-600">{stats.pts}</p>
            </div>
          </div>
          <ArrowRight className="text-gray-300 group-hover:text-blue-600 transition-colors" size={20} />
        </div>
      </div>
    </Link>
  );
};

export default TeamCard;
