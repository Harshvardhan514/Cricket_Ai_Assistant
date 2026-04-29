import React from 'react';
import { Users, Info } from 'lucide-react';
import TeamCard from '../components/TeamCard';
import teams from '../data/teams';

/**
 * All 10 teams grid page
 */
const Teams = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">IPL 2026 Teams</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Explore all 10 franchises competing for the trophy.</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-xl text-sm font-medium border border-blue-100 dark:border-blue-800">
          <Info size={16} /> 10 Active Franchises
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {teams.map((team) => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>
      
      {/* Quick Fact Section */}
      <div className="bg-gray-100 dark:bg-gray-900 rounded-3xl p-8 border border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Users className="text-blue-600" size={20} /> Recruitment Strategy 2026
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h4 className="font-bold text-blue-600">Youth First</h4>
            <p className="text-xs text-gray-500 leading-relaxed">Teams like KKR and GT have focused on Under-23 talent, spending over 40% of their purse on young prospects from domestic circuits.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-blue-600">Power All-rounders</h4>
            <p className="text-xs text-gray-500 leading-relaxed">The demand for multi-dimensional players saw record prices for players like Cameron Green (₹25.20Cr) and Sam Curran.</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-blue-600">Home Advantage</h4>
            <p className="text-xs text-gray-500 leading-relaxed">CSK and RR continue to build squads specifically for their home conditions at Chepauk and Sawai Mansingh stadiums.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teams;
