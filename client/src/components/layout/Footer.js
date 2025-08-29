import React from 'react';
import { motion } from 'framer-motion';

const Footer = ({ collapsed = false }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`bg-white border-t border-gray-200 py-4 fixed bottom-0 right-0 left-0 z-10 ${
        collapsed ? 'pl-20' : 'pl-64'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
          <div className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} BudgetBee. All rights reserved.
          </div>
          
          <div className="flex space-x-4">
            <a href="#" className="text-gray-500 hover:text-primary-600 text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-primary-600 text-sm">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-primary-600 text-sm">Help</a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Footer;
