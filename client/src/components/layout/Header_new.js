import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const Header = ({ collapsed }) => {
  const [loginUser, setLoginUser] = useState('');
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(3); // Example notification count
  
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      setLoginUser(user);
    }
  }, []);
  
  const logoutHandler = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <motion.div 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`bg-white border-b border-gray-200 fixed top-0 right-0 left-0 z-10 h-16 shadow-sm ${
        collapsed ? 'pl-20' : 'pl-64'
      }`}
    >
      <div className="flex items-center justify-between h-full px-4 sm:px-6">
        <div className="flex">
          {/* Search bar */}
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input 
                type="text" 
                className="py-2 pl-10 pr-4 block w-full bg-gray-50 border-gray-200 rounded-md text-sm focus:ring-primary-500 focus:border-primary-500" 
                placeholder="Search transactions..."
              />
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Notification icon */}
          <div className="relative">
            <button className="p-1 text-gray-500 rounded-full hover:bg-gray-100 focus:outline-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            {notifications > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-secondary-500 text-white text-xs text-center"
              >
                {notifications}
              </motion.span>
            )}
          </div>
          
          {/* User profile dropdown */}
          <div className="flex items-center">
            {loginUser && (
              <div className="flex items-center">
                <div className="hidden md:block mr-3">
                  <div className="text-sm font-medium text-gray-700">{loginUser.name}</div>
                  <div className="text-xs text-gray-500">{loginUser.email}</div>
                </div>
                <div className="flex-shrink-0">
                  <div className="relative">
                    <button
                      className="flex bg-gray-800 text-sm rounded-full focus:outline-none"
                      id="user-menu"
                      aria-expanded="false"
                    >
                      <span className="sr-only">Open user menu</span>
                      <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                        {loginUser.name?.charAt(0)?.toUpperCase() || 'U'}
                      </div>
                    </button>
                  </div>
                </div>
                <button 
                  onClick={logoutHandler}
                  className="ml-2 inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-secondary-500 hover:bg-opacity-90 focus:outline-none"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Header;
