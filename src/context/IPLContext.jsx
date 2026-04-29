import React, { createContext, useContext, useState, useEffect } from 'react';

const IPLContext = createContext();

/**
 * Global State Provider for IPL 2026 App
 */
export const IPLProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [activeTeam, setActiveTeam] = useState(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <IPLContext.Provider value={{ 
      theme, 
      toggleTheme, 
      activeTeam, 
      setActiveTeam 
    }}>
      {children}
    </IPLContext.Provider>
  );
};

export const useIPL = () => useContext(IPLContext);

export default IPLContext;
