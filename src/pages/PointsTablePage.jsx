import React, { useState } from 'react';
import { RefreshCw, Download, Info } from 'lucide-react';
import PointsTable from '../components/PointsTable';
import teams from '../data/teams';

/**
 * Full points table page with legend and refresh functionality
 */
const PointsTablePage = () => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1500);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Points Table</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Live standings of the IPL 2026 season.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-4 py-2 rounded-xl text-sm font-bold text-gray-700 dark:text-gray-300 hover:bg-gray-50 transition-all disabled:opacity-50"
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin text-blue-600' : ''} />
            {isRefreshing ? 'Syncing...' : 'Refresh'}
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 shadow-sm overflow-hidden">
        <PointsTable teams={teams} highlight={true} />
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-100 dark:border-gray-800">
          <div className="flex gap-3">
            <div className="w-4 h-4 rounded bg-green-100 dark:bg-green-900/30 flex-shrink-0"></div>
            <div>
              <p className="text-xs font-bold text-gray-900 dark:text-white">Playoff Zone</p>
              <p className="text-[10px] text-gray-400">Top 4 teams qualify for the Qualifier and Eliminator matches.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-4 h-4 rounded bg-amber-100 dark:bg-amber-900/30 flex-shrink-0"></div>
            <div>
              <p className="text-xs font-bold text-gray-900 dark:text-white">Danger Zone</p>
              <p className="text-[10px] text-gray-400">Teams at risk of elimination if next results are unfavorable.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-4 h-4 rounded bg-gray-100 dark:bg-gray-800 flex-shrink-0"></div>
            <div>
              <p className="text-xs font-bold text-gray-900 dark:text-white">NRR Impact</p>
              <p className="text-[10px] text-gray-400">Net Run Rate serves as the primary tie-breaker for equal points.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/10 rounded-2xl p-4 flex gap-3 items-start border border-blue-100 dark:border-blue-800">
        <Info size={18} className="text-blue-600 mt-0.5" />
        <p className="text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
          <strong>Note:</strong> Points table is updated in real-time as match results are confirmed. For detailed qualification scenarios, you can ask <strong>CricketGPT</strong> using the "Analyze Playoffs" command.
        </p>
      </div>
    </div>
  );
};

export default PointsTablePage;
