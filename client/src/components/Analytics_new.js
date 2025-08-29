import React from 'react';
import { motion } from 'framer-motion';
import { Progress } from 'antd';

const AnimatedProgress = ({ percent, title, color }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-4"
    >
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-gray-700">{title}</span>
        <span className="text-sm font-medium text-gray-700">{percent.toFixed(0)}%</span>
      </div>
      <Progress 
        percent={percent} 
        showInfo={false}
        strokeColor={color}
        trailColor="#f0f0f0"
        size="small"
      />
    </motion.div>
  );
};

const Analytics = ({ allTransaction }) => {
  // Create an array of categories
  const categories = [
    'salary',
    'food',
    'movie',
    'project',
    'bills',
    'medical',
    'fees',
    'tax',
    'tips',
  ];

  // Calculate analytics
  const totalTransactions = allTransaction.length;
  const totalIncomeTransactions = allTransaction.filter(
    (transaction) => transaction.type === 'income'
  );
  const totalExpenseTransactions = allTransaction.filter(
    (transaction) => transaction.type === 'expense'
  );
  
  const totalIncomePercent = (totalIncomeTransactions.length / totalTransactions) * 100 || 0;
  const totalExpensePercent = (totalExpenseTransactions.length / totalTransactions) * 100 || 0;

  // Total turnover
  const totalTurnover = allTransaction.reduce(
    (acc, transaction) => acc + transaction.amount,
    0
  );
  const totalIncomeTurnover = totalIncomeTransactions.reduce(
    (acc, transaction) => acc + transaction.amount,
    0
  );
  const totalExpenseTurnover = totalExpenseTransactions.reduce(
    (acc, transaction) => acc + transaction.amount,
    0
  );
  
  const totalIncomeTurnoverPercent = (totalIncomeTurnover / totalTurnover) * 100 || 0;
  const totalExpenseTurnoverPercent = (totalExpenseTurnover / totalTurnover) * 100 || 0;
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Transactions Count Card */}
        <motion.div 
          variants={itemVariants}
          className="bg-white rounded-lg shadow p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Transaction Count</h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{totalIncomeTransactions.length}</div>
              <div className="text-sm text-gray-500">Income</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">{totalExpenseTransactions.length}</div>
              <div className="text-sm text-gray-500">Expense</div>
            </div>
          </div>
          <div className="flex justify-center space-x-6">
            <Progress
              type="circle"
              percent={totalIncomePercent.toFixed(0)}
              strokeColor="green"
              width={80}
            />
            <Progress
              type="circle"
              percent={totalExpensePercent.toFixed(0)}
              strokeColor="red"
              width={80}
            />
          </div>
        </motion.div>

        {/* Turnover Card */}
        <motion.div 
          variants={itemVariants}
          className="bg-white rounded-lg shadow p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Total Turnover</h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">${totalIncomeTurnover.toFixed(2)}</div>
              <div className="text-sm text-gray-500">Income</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">${totalExpenseTurnover.toFixed(2)}</div>
              <div className="text-sm text-gray-500">Expense</div>
            </div>
          </div>
          <div className="flex justify-center space-x-6">
            <Progress
              type="circle"
              percent={totalIncomeTurnoverPercent.toFixed(0)}
              strokeColor="green"
              width={80}
            />
            <Progress
              type="circle"
              percent={totalExpenseTurnoverPercent.toFixed(0)}
              strokeColor="red"
              width={80}
            />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category-wise Income */}
        <motion.div 
          variants={itemVariants}
          className="bg-white rounded-lg shadow p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Income by Category</h3>
          <div className="space-y-4">
            {categories.map((category) => {
              const amount = allTransaction
                .filter(
                  (transaction) =>
                    transaction.type === 'income' && transaction.category === category
                )
                .reduce((acc, transaction) => acc + transaction.amount, 0);
                
              const percent = (amount / totalIncomeTurnover) * 100 || 0;
              
              return amount > 0 ? (
                <AnimatedProgress
                  key={`income-${category}`}
                  title={category.charAt(0).toUpperCase() + category.slice(1)}
                  percent={percent}
                  color="green"
                />
              ) : null;
            })}
            
            {!categories.some(category => {
              const amount = allTransaction
                .filter(t => t.type === 'income' && t.category === category)
                .reduce((acc, t) => acc + t.amount, 0);
              return amount > 0;
            }) && (
              <div className="text-center py-6 text-gray-500">
                No income transactions yet
              </div>
            )}
          </div>
        </motion.div>

        {/* Category-wise Expense */}
        <motion.div 
          variants={itemVariants}
          className="bg-white rounded-lg shadow p-6"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Expense by Category</h3>
          <div className="space-y-4">
            {categories.map((category) => {
              const amount = allTransaction
                .filter(
                  (transaction) =>
                    transaction.type === 'expense' && transaction.category === category
                )
                .reduce((acc, transaction) => acc + transaction.amount, 0);
                
              const percent = (amount / totalExpenseTurnover) * 100 || 0;
              
              return amount > 0 ? (
                <AnimatedProgress
                  key={`expense-${category}`}
                  title={category.charAt(0).toUpperCase() + category.slice(1)}
                  percent={percent}
                  color="red"
                />
              ) : null;
            })}
            
            {!categories.some(category => {
              const amount = allTransaction
                .filter(t => t.type === 'expense' && t.category === category)
                .reduce((acc, t) => acc + t.amount, 0);
              return amount > 0;
            }) && (
              <div className="text-center py-6 text-gray-500">
                No expense transactions yet
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Analytics;
