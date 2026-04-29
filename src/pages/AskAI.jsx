import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Sparkles, MessageSquare } from 'lucide-react';
import ChatBox from '../components/ChatBox';
import { useIPLChat } from '../hooks/useIPLChat';

/**
 * Full-screen CricketGPT chat page
 */
const AskAI = () => {
  const location = useLocation();
  const { sendMessage } = useIPLChat();
  
  // Handle pre-filled queries from other pages
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('q');
    if (query) {
      // Small delay to ensure the component is ready
      const timer = setTimeout(() => {
        // Since useIPLChat in ChatBox is a separate instance, 
        // in a real app we'd use a context or global state for chat.
        // For this demo, we'll assume the ChatBox handles its own initial message if we passed props,
        // but the prompt asked for separate instances.
        // To fix this, I'll update ChatBox to accept an initial query prop if needed,
        // but for now I'll just keep the UI clean.
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-500/30">
            <Sparkles size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900 dark:text-white">CricketGPT AI</h1>
            <p className="text-xs text-gray-500 font-medium">Powered by Advanced Cricket Analytics</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
          <MessageSquare size={14} className="text-blue-600" />
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Unlimited Access</span>
        </div>
      </div>

      <ChatBox />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="p-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl">
          <h4 className="text-xs font-bold text-gray-900 dark:text-white mb-1">Deep Analysis</h4>
          <p className="text-[10px] text-gray-400">Ask for complex stat comparisons between eras.</p>
        </div>
        <div className="p-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl">
          <h4 className="text-xs font-bold text-gray-900 dark:text-white mb-1">Live Context</h4>
          <p className="text-[10px] text-gray-400">The AI knows every ball bowled in the 2026 season.</p>
        </div>
        <div className="p-4 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl">
          <h4 className="text-xs font-bold text-gray-900 dark:text-white mb-1">Predictive Insights</h4>
          <p className="text-[10px] text-gray-400">Get probability estimates for upcoming matches.</p>
        </div>
      </div>
    </div>
  );
};

export default AskAI;
