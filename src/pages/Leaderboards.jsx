import React, { useState } from 'react';
import { Award, Zap, Target, Gauge } from 'lucide-react';
import LeaderboardTable from '../components/LeaderboardTable';
import players from '../data/players';

/**
 * Statistics leaderboards page with tabs for different categories
 */
const Leaderboards = () => {
  const [activeTab, setActiveTab] = useState('Orange Cap');

  const topRuns = [...players].sort((a, b) => (b.stats.runs || 0) - (a.stats.runs || 0));
  const topWickets = [...players].sort((a, b) => (b.stats.wickets || 0) - (a.stats.wickets || 0));
  const topSR = [...players].filter(p => p.stats.sr).sort((a, b) => (b.stats.sr || 0) - (a.stats.sr || 0));

  const tabs = [
    { name: 'Orange Cap', icon: <Zap size={16} />, color: 'text-orange-500' },
    { name: 'Purple Cap', icon: <Target size={16} />, color: 'text-purple-600' },
    { name: 'Strike Rate', icon: <Gauge size={16} />, color: 'text-blue-600' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'Orange Cap':
        return <LeaderboardTable data={topRuns} statLabel="Runs" statKey="runs" />;
      case 'Purple Cap':
        return <LeaderboardTable data={topWickets} statLabel="Wickets" statKey="wickets" />;
      case 'Strike Rate':
        return <LeaderboardTable data={topSR} statLabel="S/R" statKey="sr" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 rounded-2xl">
          <Award size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Season Leaderboards</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Recognizing the top statistical giants of IPL 2026.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-sm">
        <div className="flex border-b border-gray-100 dark:border-gray-800 overflow-x-auto">
          {tabs.map(tab => (
            <button 
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`flex items-center gap-2 px-8 py-5 text-sm font-bold transition-all relative whitespace-nowrap ${
                activeTab === tab.name ? tab.color : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {tab.icon}
              {tab.name}
              {activeTab === tab.name && (
                <div className={`absolute bottom-0 left-0 right-0 h-1 rounded-t-full ${
                  tab.name === 'Orange Cap' ? 'bg-orange-500' : 
                  tab.name === 'Purple Cap' ? 'bg-purple-600' : 
                  'bg-blue-600'
                }`}></div>
              )}
            </button>
          ))}
        </div>
        
        <div className="p-2">
          {renderContent()}
        </div>
      </div>

      {/* Stats Highlight */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl p-8 text-white">
          <h3 className="text-xl font-bold mb-2">Orange Cap Race</h3>
          <p className="text-sm opacity-90 mb-6 leading-relaxed">The battle for the leading run-scorer remains tight. Virat Kohli currently leads, but Ruturaj Gaikwad is catching up with two consecutive fifties.</p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center font-black text-2xl">1</div>
            <div>
              <p className="font-bold">Virat Kohli (RCB)</p>
              <p className="text-sm font-medium opacity-80">324 Runs</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-600 to-indigo-800 rounded-3xl p-8 text-white">
          <h3 className="text-xl font-bold mb-2">Purple Cap Race</h3>
          <p className="text-sm opacity-90 mb-6 leading-relaxed">Jasprit Bumrah's economy rate of 6.2 makes him the most dangerous bowler of the season, leading the wickets tally with 12 scalps.</p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center font-black text-2xl">1</div>
            <div>
              <p className="font-bold">Jasprit Bumrah (MI)</p>
              <p className="text-sm font-medium opacity-80">12 Wickets</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboards;
