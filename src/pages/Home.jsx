import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Trophy, 
  Activity, 
  Target, 
  Zap, 
  Search,
  ChevronRight
} from 'lucide-react';
import StatCard from '../components/StatCard';
import MatchCard from '../components/MatchCard';
import LeaderboardTable from '../components/LeaderboardTable';
import { players } from '../data/players';
import { teams } from '../data/teams';

/**
 * Dashboard Home Page
 */
const Home = () => {
  const navigate = useNavigate();
  const [query, setQuery] = React.useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/ask?q=${encodeURIComponent(query)}`);
    }
  };

  const recentMatches = [
    { team1: 'CSK', team2: 'MI', score1: '185/4', score2: '182/7', result: 'CSK won by 3 runs', date: 'Tonight', status: 'Live' },
    { team1: 'RCB', team2: 'KKR', score1: '210/6', score2: '212/4', result: 'KKR won by 6 wickets', date: 'Yesterday', status: 'Finished' },
    { team1: 'GT', team2: 'RR', score1: '165/8', score2: '168/2', result: 'RR won by 8 wickets', date: '28 Apr 2026', status: 'Finished' },
  ];

  const topRunScorers = [...players].sort((a, b) => (b.stats.runs || 0) - (a.stats.runs || 0)).slice(0, 5);
  const topWicketTakers = [...players].sort((a, b) => (b.stats.wickets || 0) - (a.stats.wickets || 0)).slice(0, 5);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-blue-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl shadow-blue-500/20">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-500/50 text-xs font-bold uppercase tracking-wider mb-4 border border-white/20 backdrop-blur-sm">
            Live from IPL 2026
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            The Future of Cricket <br/>Analysis is <span className="text-blue-200">AI-Powered.</span>
          </h1>
          
          <form onSubmit={handleSearch} className="flex items-center bg-white rounded-2xl p-1 shadow-lg">
            <div className="flex-1 px-4 flex items-center text-gray-400">
              <Search size={20} />
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask CricketGPT about players, stats, or teams..." 
                className="w-full bg-transparent border-none outline-none text-gray-800 py-3 px-3 placeholder:text-gray-400"
              />
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md">
              Ask AI
            </button>
          </form>
        </div>
        
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-64 h-64 bg-blue-400/20 rounded-full blur-2xl"></div>
      </section>

      {/* Stats Grid */}
      <section>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Activity size={20} className="text-blue-600" /> Season Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Matches" value="42 / 74" icon={<Trophy size={20}/>} color="text-yellow-600" />
          <StatCard title="Highest Score" value="263/3" icon={<Zap size={20}/>} color="text-orange-600" />
          <StatCard title="Most Wickets" value="12" icon={<Target size={20}/>} color="text-purple-600" />
          <StatCard title="Top Six Hitter" value="22" icon={<Zap size={20}/>} color="text-blue-600" />
        </div>
      </section>

      {/* Matches and Standings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Matches */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Latest Results</h2>
            <button onClick={() => navigate('/points-table')} className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:underline">
              View All <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentMatches.map((m, i) => <MatchCard key={i} match={m} />)}
          </div>
        </div>

        {/* Leaderboard Preview */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Top Performers</h2>
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden">
            <div className="flex border-b border-gray-100 dark:border-gray-800">
              <button className="flex-1 py-3 text-sm font-bold border-b-2 border-blue-600 text-blue-600 bg-blue-50/30">Orange Cap</button>
              <button onClick={() => navigate('/leaderboards')} className="flex-1 py-3 text-sm font-medium text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800">Purple Cap</button>
            </div>
            <LeaderboardTable data={topRunScorers} statLabel="Runs" statKey="runs" />
            <button 
              onClick={() => navigate('/leaderboards')}
              className="w-full py-3 text-sm font-semibold text-gray-500 border-t border-gray-50 dark:border-gray-800 hover:text-blue-600 transition-colors"
            >
              Full Leaderboards
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
