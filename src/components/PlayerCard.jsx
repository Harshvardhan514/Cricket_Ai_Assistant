import React from 'react';
import { Link } from 'react-router-dom';
import { User, Shield, Zap } from 'lucide-react';

/**
 * Player profile card component for grids
 * @param {Object} player - Player data object
 */
const PlayerCard = ({ player }) => {
  const { id, name, team, role, stats, price } = player;

  return (
    <Link 
      to={`/players/${id}`}
      className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:border-blue-500 transition-colors group"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-14 h-14 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 group-hover:text-blue-500 transition-colors">
          <User size={28} />
        </div>
        <div>
          <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">{name}</h3>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold">{team}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{role}</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold mb-1 flex items-center gap-1">
            <Zap size={10} /> {stats.runs ? 'Runs' : 'Wickets'}
          </p>
          <p className="font-bold text-lg text-gray-900 dark:text-white">
            {stats.runs || stats.wickets || '0'}
          </p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold mb-1 flex items-center gap-1">
            <Shield size={10} /> Value
          </p>
          <p className="font-bold text-xs text-gray-700 dark:text-gray-300">
            {price}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default PlayerCard;
