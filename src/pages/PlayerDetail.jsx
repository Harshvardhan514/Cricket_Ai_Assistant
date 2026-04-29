import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MessageSquare, 
  User, 
  Shield, 
  Calendar, 
  Globe,
  Zap,
  Target,
  BarChart
} from 'lucide-react';
import players from '../data/players';

/**
 * Detailed player profile page
 */
const PlayerDetail = () => {
  const { playerSlug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Batting');

  const player = players.find(p => p.id === playerSlug);

  if (!player) {
    return <div className="text-center py-20">Player not found.</div>;
  }

  const tabs = ['Batting', 'Bowling', 'Career'];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <button 
        onClick={() => navigate('/players')}
        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-medium transition-colors"
      >
        <ArrowLeft size={16} /> Back to Players
      </button>

      {/* Profile Header Card */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
          <div className="w-32 h-32 md:w-48 md:h-48 rounded-3xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400">
            <User size={64} />
          </div>
          
          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                <h1 className="text-4xl font-black text-gray-900 dark:text-white">{player.name}</h1>
                <span className="inline-block w-fit mx-auto md:mx-0 px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-bold uppercase">
                  {player.team}
                </span>
              </div>
              <p className="text-lg text-gray-500 dark:text-gray-400 font-medium">{player.role}</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-gray-50 dark:bg-gray-800 text-gray-400 rounded-lg"><Globe size={16} /></div>
                <div>
                  <p className="text-gray-400 text-[10px] uppercase font-bold">Nationality</p>
                  <p className="font-bold text-gray-800 dark:text-gray-200">{player.nationality}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-gray-50 dark:bg-gray-800 text-gray-400 rounded-lg"><Calendar size={16} /></div>
                <div>
                  <p className="text-gray-400 text-[10px] uppercase font-bold">Age</p>
                  <p className="font-bold text-gray-800 dark:text-gray-200">{player.age} Years</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-gray-50 dark:bg-gray-800 text-gray-400 rounded-lg"><Shield size={16} /></div>
                <div>
                  <p className="text-gray-400 text-[10px] uppercase font-bold">Auction Price</p>
                  <p className="font-bold text-blue-600">{player.price}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-gray-50 dark:bg-gray-800 text-gray-400 rounded-lg"><BarChart size={16} /></div>
                <div>
                  <p className="text-gray-400 text-[10px] uppercase font-bold">Status</p>
                  <p className="font-bold text-green-600">Active</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => navigate(`/ask?q=Analyze ${player.name}'s performance in IPL 2026 so far`)}
              className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 px-6 py-3 rounded-xl font-bold transition-all"
            >
              <MessageSquare size={18} /> Ask AI about Player
            </button>
          </div>
        </div>
      </div>

      {/* Stats Tabs */}
      <div className="space-y-6">
        <div className="flex border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
          {tabs.map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-4 text-sm font-bold transition-all relative ${
                activeTab === tab ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {tab}
              {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full"></div>}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-500">
          {activeTab === 'Batting' ? (
            <>
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl">
                <p className="text-xs font-bold text-gray-400 uppercase mb-2">Runs Scored</p>
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-black text-gray-900 dark:text-white">{player.stats.runs || '0'}</span>
                  <div className="p-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-md"><Zap size={16} fill="currentColor" /></div>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl">
                <p className="text-xs font-bold text-gray-400 uppercase mb-2">Strike Rate</p>
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-black text-gray-900 dark:text-white">{player.stats.sr || '0.0'}</span>
                  <div className="p-1.5 bg-orange-50 dark:bg-orange-900/20 text-orange-600 rounded-md"><Zap size={16} fill="currentColor" /></div>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl">
                <p className="text-xs font-bold text-gray-400 uppercase mb-2">Average</p>
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-black text-gray-900 dark:text-white">{player.stats.avg || '0.0'}</span>
                  <div className="p-1.5 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-md"><Target size={16} /></div>
                </div>
              </div>
            </>
          ) : (
            <div className="col-span-3 py-10 text-center bg-gray-50 dark:bg-gray-900/50 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800 text-gray-500 font-medium">
              Stats for this category are being updated from the latest match.
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">Recent Form (Last 5)</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-100 dark:border-gray-800">
                  <th className="pb-3 px-2 font-bold uppercase">Match</th>
                  <th className="pb-3 px-2 font-bold uppercase">Opponent</th>
                  <th className="pb-3 px-2 font-bold uppercase text-right">Runs</th>
                  <th className="pb-3 px-2 font-bold uppercase text-right">S/R</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                <tr className="text-gray-600 dark:text-gray-300">
                  <td className="py-3 px-2">Match 42</td>
                  <td className="py-3 px-2 font-bold">vs MI</td>
                  <td className="py-3 px-2 text-right font-black">52 (34)</td>
                  <td className="py-3 px-2 text-right">152.9</td>
                </tr>
                <tr className="text-gray-600 dark:text-gray-300">
                  <td className="py-3 px-2">Match 38</td>
                  <td className="py-3 px-2 font-bold">vs RR</td>
                  <td className="py-3 px-2 text-right font-black">84* (45)</td>
                  <td className="py-3 px-2 text-right">186.7</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerDetail;
