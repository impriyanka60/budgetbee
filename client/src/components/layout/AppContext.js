import React, { createContext, useState, useContext } from 'react';

// Create context
const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const switchTab = (tab) => {
    console.log('AppContext: Switching to tab:', tab);
    setActiveTab(tab);
  };

  return (
    <AppContext.Provider value={{ activeTab, switchTab }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
