import React, { useState, useEffect } from 'react';
import { DatePicker, Spin } from 'antd';
import axios from 'axios';
import TransactionPDF from './TransactionPDF';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { motion } from 'framer-motion';
import { useTheme } from './layout/ThemeContext';
import { toast } from 'react-toastify';

const { RangePicker } = DatePicker;

const DownloadCenter = () => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState([null, null]);
  const [type, setType] = useState('all');
  const { theme } = useTheme();

  // Fetch all transactions
  useEffect(() => {
    const getAllTransactions = async () => {
      try {
        setLoading(true);
        const userString = localStorage.getItem('user');
        
        if (!userString) {
          toast.error("User information not found. Please log in again.");
          return;
        }
        
        const user = JSON.parse(userString);
        
        if (!user || !user._id) {
          toast.error("Invalid user information. Please log in again.");
          return;
        }
        
        console.log("Fetching transactions for user:", user._id);
          const res = await axios.post('/transactions/getAlltransactions', { 
          userid: user._id,
          frequency: 365, // Get transactions for the whole year by default
          type: 'all'
        });
          // Check response format and adapt to it
        if (res.data && Array.isArray(res.data)) {
          console.log("Transactions fetched:", res.data.length);
          setTransactions(res.data);
          setFilteredTransactions(res.data);
        } else if (res.data && res.data.transactions) {
          console.log("Transactions fetched:", res.data.transactions.length);
          setTransactions(res.data.transactions);
          setFilteredTransactions(res.data.transactions);
        } else {
          console.error("Unexpected response format:", res.data);
          toast.error("Failed to fetch transactions. Unexpected server response.");
        }
      } catch (error) {
        console.error('Failed to fetch transactions:', error);
        toast.error("An error occurred while fetching your transactions.");
      } finally {
        setLoading(false);
      }
    };
    
    getAllTransactions();
  }, []);

  // Filter transactions based on date range and type
  const filterTransactions = () => {
    let filtered = [...transactions];
    
    // Filter by type
    if (type !== 'all') {
      filtered = filtered.filter(t => t.type === type);
    }
      // Filter by date range
    if (dateRange[0] && dateRange[1]) {
      try {
        // Check if dateRange items are moment objects or Date objects and handle accordingly
        const startDate = typeof dateRange[0].toDate === 'function' ? dateRange[0].toDate() : new Date(dateRange[0]);
        const endDate = typeof dateRange[1].toDate === 'function' ? dateRange[1].toDate() : new Date(dateRange[1]);
        
        // Set end date to end of day
        endDate.setHours(23, 59, 59, 999);
        
        filtered = filtered.filter(t => {
          const transactionDate = new Date(t.date);
          return transactionDate >= startDate && transactionDate <= endDate;
        });
        
        console.log("Date filtering - Start date:", startDate, "End date:", endDate);
        console.log("Filtered transactions after date filter:", filtered.length);
      } catch (error) {
        console.error("Error filtering by date:", error);
        toast.error("Error filtering by date range. Please try again.");
      }
    }
    
    console.log("Filtered transactions:", filtered);
    setFilteredTransactions(filtered);
  };

  // Handle date range change
  const handleDateChange = (dates) => {
    console.log("Date range changed:", dates);
    setDateRange(dates);
  };

  // Handle type change
  const handleTypeChange = (newType) => {
    console.log("Type changed:", newType);
    setType(newType);
  };

  // Apply filters
  const applyFilters = () => {
    console.log("Applying filters - Type:", type, "Date range:", dateRange);
    filterTransactions();
    toast.success("Filters applied successfully!");
  };

  // Reset filters
  const resetFilters = () => {
    console.log("Resetting filters");
    setDateRange([null, null]);
    setType('all');
    setFilteredTransactions(transactions);
    toast.info("Filters have been reset.");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <h1 className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>
        Download Transaction Reports
      </h1>
      
      <Card className={`p-6 ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'}`}>
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Filter Transactions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Date Range</label>              <RangePicker 
                onChange={handleDateChange}
                value={dateRange}
                className={`w-full ${theme === 'dark' ? 'ant-picker-dark' : ''}`}
                style={{ 
                  backgroundColor: theme === 'dark' ? '#374151' : '#ffffff',
                  borderColor: theme === 'dark' ? '#4B5563' : '#D1D5DB',
                  color: theme === 'dark' ? '#ffffff' : '#1F2937'
                }}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Transaction Type</label>
              <div className="flex space-x-2">
                <Button 
                  variant={type === 'all' ? 'default' : 'outline'}
                  onClick={() => handleTypeChange('all')}
                  size="sm"
                >
                  All
                </Button>
                <Button 
                  variant={type === 'income' ? 'default' : 'outline'}
                  onClick={() => handleTypeChange('income')}
                  size="sm"
                  className={type === 'income' ? 'bg-green-600' : ''}
                >
                  Income
                </Button>
                <Button 
                  variant={type === 'expense' ? 'default' : 'outline'}
                  onClick={() => handleTypeChange('expense')}
                  size="sm"
                  className={type === 'expense' ? 'bg-red-600' : ''}
                >
                  Expense
                </Button>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <Button onClick={applyFilters}>Apply Filters</Button>
            <Button variant="outline" onClick={resetFilters}>Reset</Button>
          </div>
        </div>
      </Card>
        <Card className={`p-6 ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'}`}>
        {loading ? (
          <div className="flex justify-center items-center py-10">
            <Spin size="large" />
            <p className="ml-3">Loading your transactions...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center flex-wrap gap-3">
              <h2 className="text-lg font-semibold">
                Download Report ({filteredTransactions.length} transactions)
              </h2>
              
              {filteredTransactions.length > 0 && (
                <div>
                  <TransactionPDF 
                    transactions={filteredTransactions}
                    title={`Transaction Report - ${type.charAt(0).toUpperCase() + type.slice(1)}`}
                  />
                  <p className="text-xs mt-1 text-gray-500 dark:text-gray-400">Click to download as PDF</p>
                </div>
              )}
            </div>
            
            {filteredTransactions.length === 0 ? (
              <div className="text-center py-10">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="mt-4 text-lg font-medium">No transactions found</p>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {transactions.length === 0 
                    ? "You haven't added any transactions yet." 
                    : "No transactions match your current filters."}
                </p>
              </div>
            ) : (
              <div className={`border ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'} rounded-lg overflow-hidden`}>
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className={`${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Date</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Category</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Amount</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Type</th>
                    </tr>
                  </thead>
                  <tbody className={`${theme === 'dark' ? 'divide-y divide-gray-700' : 'divide-y divide-gray-200'}`}>
                    {filteredTransactions.slice(0, 5).map((transaction, index) => (
                      <tr key={index} className={theme === 'dark' ? 'bg-gray-800' : ''}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {new Date(transaction.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {transaction.category}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          ${Number(transaction.amount).toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span 
                            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              transaction.type === 'income'
                                ? theme === 'dark' ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-800'
                                : theme === 'dark' ? 'bg-red-900 text-red-200' : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {transaction.type}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {filteredTransactions.length > 5 && (
                      <tr>
                        <td 
                          colSpan="4" 
                          className="px-6 py-4 text-center text-sm italic"
                        >
                          ... and {filteredTransactions.length - 5} more transactions. Download the PDF to see all.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
            
            {filteredTransactions.length > 0 && (
              <div className="flex justify-center mt-6">
                <TransactionPDF 
                  transactions={filteredTransactions}
                  title={`Transaction Report - ${type.charAt(0).toUpperCase() + type.slice(1)}`}
                />
              </div>
            )}
          </div>
        )}
      </Card>
    </motion.div>
  );
};

export default DownloadCenter;
