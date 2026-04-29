import React, { useState } from 'react';
import { Search, Filter, User } from 'lucide-react';
import PlayerCard from '../components/PlayerCard';
import players from '../data/players';
import teams from '../data/teams';

/**
 * Player search and browse page
 */
const Players = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [teamFilter, setTeamFilter] = useState('All');
  const [roleFilter, setRoleFilter] = useState('All');

  const filteredPlayers = players.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTeam = teamFilter === 'All' || p.team === teamFilter;
    const matchesRole = roleFilter === 'All' || p.role.includes(roleFilter);
    return matchesSearch && matchesTeam && matchesRole;
  });

  const roles = ['Batter', 'Bowler', 'All-rounder', 'WK'];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Player Database</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Search and analyze all 200+ squad members of IPL 2026.</p>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2 relative flex items-center">
            <Search className="absolute left-3 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by player name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 transition-all dark:text-white"
            />
          </div>
          
          <div className="relative flex items-center">
            <Filter className="absolute left-3 text-gray-400" size={18} />
            <select 
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-sm appearance-none focus:ring-2 focus:ring-blue-500 transition-all dark:text-white"
            >
              <option value="All">All Teams</option>
              {teams.map(t => <option key={t.id} value={t.shortName}>{t.shortName}</option>)}
            </select>
          </div>

          <div className="relative flex items-center">
            <User className="absolute left-3 text-gray-400" size={18} />
            <select 
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-sm appearance-none focus:ring-2 focus:ring-blue-500 transition-all dark:text-white"
            >
              <option value="All">All Roles</option>
              {roles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="flex justify-between items-center px-2">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{filteredPlayers.length} Players Found</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPlayers.length > 0 ? (
          filteredPlayers.map(p => <PlayerCard key={p.id} player={p} />)
        ) : (
          <div className="col-span-full py-20 text-center text-gray-500 font-medium">
            No players matching your criteria were found.
          </div>
        )}
      </div>
    </div>
  );
};

export default Players;
