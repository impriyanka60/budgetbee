import React, { useState, useCallback, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import { useAppContext } from './AppContext';
import { useTheme } from './ThemeContext';

const Layout = ({ children, onTabChange }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { activeTab, switchTab } = useAppContext();
  const { theme } = useTheme();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  
  // Effect to handle window resize events
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768 && !collapsed) {
        setCollapsed(true);
      }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize(); // Check initial size
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [collapsed]);
  
  // Effect to ensure onTabChange is called with initial tab value
  useEffect(() => {
    if (onTabChange) {
      console.log('Initial tab notification:', activeTab);
      onTabChange(activeTab);
    }
  }, [activeTab, onTabChange]);
  
  const handleTabChange = useCallback((tab) => {
    console.log('Layout received tab change:', tab);
    switchTab(tab);
    if (onTabChange) {
      console.log('Calling onTabChange with:', tab);
      onTabChange(tab);
    }
  }, [onTabChange, switchTab]);
  
  return (
    <div className={`${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} min-h-screen transition-colors duration-300`}>
      <Sidebar 
        collapsed={collapsed} 
        setCollapsed={setCollapsed}
      />
      
      <Header collapsed={collapsed} />
      
      <main 
        className={`pt-24 pb-20 px-4 sm:px-6 md:px-8 transition-all duration-300 ${
          isMobile ? 'ml-0' : (collapsed ? 'ml-20' : 'ml-64')
        }`}
      >
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
      
      <Footer collapsed={collapsed} />
    </div>
  );
}

export default Layout;
