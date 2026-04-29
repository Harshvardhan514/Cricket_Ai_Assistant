import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Trophy, 
  MapPin, 
  User, 
  MessageSquare,
  ArrowLeft,
  ChevronRight
} from 'lucide-react';
import teams from '../data/teams';
import players from '../data/players';

/**
 * Detailed view for a single team
 */
const TeamDetail = () => {
  const { teamSlug } = useParams();
  const navigate = useNavigate();
  
  const team = teams.find(t => t.id === teamSlug);
  const teamPlayers = players.filter(p => p.team === team.shortName);

  if (!team) {
    return <div className="text-center py-20">Team not found.</div>;
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <button 
        onClick={() => navigate('/teams')}
        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-medium transition-colors"
      >
        <ArrowLeft size={16} /> Back to Teams
      </button>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Left: Team Info */}
        <div className="lg:w-1/3 space-y-6">
          <div className={`p-8 rounded-3xl ${team.color} text-white shadow-xl relative overflow-hidden`}>
            <span className="text-8xl font-black absolute -right-4 -bottom-4 opacity-20">{team.shortName}</span>
            <div className="relative z-10">
              <h1 className="text-4xl font-black mb-2">{team.name}</h1>
              <div className="flex items-center gap-2 text-white/80 font-medium">
                <Trophy size={18} /> {team.stats.pts} Points
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 space-y-4">
            <h3 className="font-bold text-gray-900 dark:text-white">Team Details</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg"><User size={16} /></div>
                <div>
                  <p className="text-gray-400 text-[10px] uppercase font-bold">Captain</p>
                  <p className="font-bold text-gray-800 dark:text-gray-200">{team.captain}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg"><User size={16} /></div>
                <div>
                  <p className="text-gray-400 text-[10px] uppercase font-bold">Head Coach</p>
                  <p className="font-bold text-gray-800 dark:text-gray-200">{team.coach}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg"><MapPin size={16} /></div>
                <div>
                  <p className="text-gray-400 text-[10px] uppercase font-bold">Home Ground</p>
                  <p className="font-bold text-gray-800 dark:text-gray-200">{team.home}</p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => navigate(`/ask?q=Tell me everything about ${team.name}`)}
              className="w-full mt-4 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition-all shadow-md shadow-blue-500/20"
            >
              <MessageSquare size={18} /> Ask CricketGPT
            </button>
          </div>
        </div>

        {/* Right: Squad and Stats */}
        <div className="lg:w-2/3 w-full space-y-8">
          {/* Key Stats Row */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 rounded-2xl text-center">
              <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Matches</p>
              <p className="text-2xl font-black text-gray-900 dark:text-white">{team.stats.matches}</p>
            </div>
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 rounded-2xl text-center">
              <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Wins</p>
              <p className="text-2xl font-black text-green-600">{team.stats.wins}</p>
            </div>
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 rounded-2xl text-center">
              <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">NRR</p>
              <p className={`text-2xl font-black ${team.stats.nrr >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                {team.stats.nrr > 0 ? '+' : ''}{team.stats.nrr.toFixed(3)}
              </p>
            </div>
          </div>

          {/* Squad Table */}
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
              <h3 className="font-bold text-gray-900 dark:text-white">Active Squad</h3>
              <span className="text-xs font-bold text-gray-400">{teamPlayers.length} Players Listed</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left bg-gray-50 dark:bg-gray-800/50">
                    <th className="py-4 px-6 font-bold text-gray-500 uppercase text-[10px]">Player</th>
                    <th className="py-4 px-6 font-bold text-gray-500 uppercase text-[10px]">Role</th>
                    <th className="py-4 px-6 font-bold text-gray-500 uppercase text-[10px]">Nationality</th>
                    <th className="py-4 px-6 font-bold text-gray-500 uppercase text-[10px] text-right">Auction Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {teamPlayers.map(p => (
                    <tr key={p.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/20 transition-colors cursor-pointer group" onClick={() => navigate(`/players/${p.id}`)}>
                      <td className="py-4 px-6">
                        <span className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">{p.name}</span>
                      </td>
                      <td className="py-4 px-6 text-gray-500 dark:text-gray-400 font-medium">{p.role}</td>
                      <td className="py-4 px-6 text-gray-500 dark:text-gray-400">{p.nationality}</td>
                      <td className="py-4 px-6 text-right font-black text-gray-900 dark:text-white">{p.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800/30 text-center">
              <button className="text-blue-600 text-xs font-bold flex items-center justify-center gap-1 mx-auto hover:underline">
                View Scouting Reports <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamDetail;
