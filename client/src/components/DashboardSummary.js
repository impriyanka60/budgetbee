import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, Typography, Box, Avatar, Grid, LinearProgress, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useTheme } from './layout/ThemeContext';

const animationConfig = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

// Styled components using MUI system
const StyledCard = styled(Card)(({ theme, cardColor, isDark, gradientStart, gradientEnd }) => ({
  borderRadius: 16,
  boxShadow: isDark 
    ? '0 8px 16px rgba(0, 0, 0, 0.3)'
    : '0 8px 16px rgba(145, 158, 171, 0.16)',
  transition: 'all 0.3s ease',
  height: '100%',
  position: 'relative',
  overflow: 'hidden',
  background: gradientStart && gradientEnd 
    ? `linear-gradient(135deg, ${gradientStart} 0%, ${gradientEnd} 100%)` 
    : 'inherit',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: isDark
      ? '0 12px 24px rgba(0, 0, 0, 0.4)'
      : '0 12px 24px rgba(145, 158, 171, 0.2)',
  },
  '&:before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '4px',
    backgroundColor: cardColor || theme.palette.primary.main,
  },
}));

const StyledAvatar = styled(Avatar)(({ bg, fg }) => ({
  backgroundColor: bg,
  color: fg,
  width: 56,
  height: 56,
  boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
  animation: 'pulse 2s infinite',
  '@keyframes pulse': {
    '0%': {
      boxShadow: '0 0 0 0 rgba(0, 0, 0, 0.1)',
    },
    '70%': {
      boxShadow: '0 0 0 10px rgba(0, 0, 0, 0)',
    },
    '100%': {
      boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
    },
  },
}));

const DashboardSummaryCard = ({ title, value, description, icon, color, percentage = null, trend = null }) => {
  const { theme: appTheme } = useTheme();
  const isDark = appTheme === 'dark';
  
  // Determine colors based on type
  let cardColor, gradientStart, gradientEnd, textColor, avatarBg, avatarColor;
  
  if (color.includes('green')) {
    cardColor = '#10B981';
    gradientStart = isDark ? '#0B815A' : '#DCFCE7';
    gradientEnd = isDark ? '#10B981' : '#ECFDF5';
    textColor = isDark ? '#FFFFFF' : '#065F46';
    avatarBg = isDark ? '#065F46' : 'rgba(16, 185, 129, 0.2)';
    avatarColor = isDark ? '#ECFDF5' : '#10B981';
  } else if (color.includes('red')) {
    cardColor = '#EF4444';
    gradientStart = isDark ? '#B91C1C' : '#FEE2E2';
    gradientEnd = isDark ? '#EF4444' : '#FEF2F2';
    textColor = isDark ? '#FFFFFF' : '#B91C1C';
    avatarBg = isDark ? '#B91C1C' : 'rgba(239, 68, 68, 0.2)';
    avatarColor = isDark ? '#FEE2E2' : '#EF4444';
  } else if (color.includes('indigo')) {
    cardColor = '#6366F1';
    gradientStart = isDark ? '#4338CA' : '#E0E7FF';
    gradientEnd = isDark ? '#6366F1' : '#EEF2FF';
    textColor = isDark ? '#FFFFFF' : '#4338CA';
    avatarBg = isDark ? '#4338CA' : 'rgba(99, 102, 241, 0.2)';
    avatarColor = isDark ? '#E0E7FF' : '#6366F1';
  } else { // blue default
    cardColor = '#3B82F6';
    gradientStart = isDark ? '#1E40AF' : '#DBEAFE';
    gradientEnd = isDark ? '#3B82F6' : '#EFF6FF';
    textColor = isDark ? '#FFFFFF' : '#1E40AF';
    avatarBg = isDark ? '#1E40AF' : 'rgba(59, 130, 246, 0.2)';
    avatarColor = isDark ? '#DBEAFE' : '#3B82F6';
  }

  return (
    <motion.div 
      variants={animationConfig} 
      style={{ height: '100%' }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <StyledCard 
        cardColor={cardColor} 
        isDark={isDark}
        gradientStart={gradientStart}
        gradientEnd={gradientEnd}
      >
        <CardContent sx={{ height: '100%' }}>
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column',
            height: '100%',
            justifyContent: 'space-between'
          }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
              <Box>
                <Typography variant="h6" component="h3" sx={{ 
                  fontWeight: 600, 
                  color: textColor,
                  fontSize: '1.1rem',
                  mb: 0.5
                }}>
                  {title}
                </Typography>
                <Typography variant="body2" sx={{ color: isDark ? 'rgba(255,255,255,0.7)' : 'text.secondary' }}>
                  {description}
                </Typography>
              </Box>
              <StyledAvatar bg={avatarBg} fg={avatarColor}>
                {icon}
              </StyledAvatar>
            </Box>
            
            <Box>
              <Typography 
                variant="h4" 
                component="p" 
                sx={{ 
                  fontWeight: 700, 
                  color: textColor,
                  letterSpacing: '-0.5px',
                  fontSize: '1.75rem',
                  mb: 1
                }}
              >
                {value}
              </Typography>
              
              {percentage !== null && (
                <Box sx={{ mt: 1, mb: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="caption" sx={{ color: isDark ? 'rgba(255,255,255,0.7)' : 'text.secondary' }}>
                      {trend === 'up' ? 'Increased' : 'Decreased'} by
                    </Typography>
                    <Typography variant="caption" fontWeight="bold" sx={{ color: textColor }}>
                      {percentage}%
                    </Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={Math.min(Math.max(percentage, 0), 100)} 
                    sx={{ 
                      height: 4, 
                      borderRadius: 2,
                      backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: cardColor
                      }
                    }}
                  />
                </Box>
              )}
              
              {trend !== null && (
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                  <Chip
                    size="small"
                    label={trend === 'up' ? 'Increased' : 'Decreased'}
                    sx={{ 
                      backgroundColor: trend === 'up' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: trend === 'up' ? '#10B981' : '#EF4444',
                      fontWeight: 500,
                      fontSize: '0.75rem'
                    }}
                  />
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      ml: 1, 
                      color: isDark ? 'rgba(255,255,255,0.6)' : 'text.secondary',
                      fontStyle: 'italic'
                    }}
                  >
                    compared to last month
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
        </CardContent>
      </StyledCard>
    </motion.div>
  );
};

const DashboardSummary = ({ allTransaction = [] }) => {
  // Calculate summary data
  const totalIncome = allTransaction
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const totalExpense = allTransaction
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const balance = totalIncome - totalExpense;
  
  // Calculate current month data
  const today = new Date();
  const thisMonthTransactions = allTransaction.filter(t => {
    const transDate = new Date(t.date);
    return transDate.getMonth() === today.getMonth() && 
           transDate.getFullYear() === today.getFullYear();
  });
  
  const thisMonthIncome = thisMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const thisMonthExpense = thisMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
    
  // Calculate previous month data for comparison
  const prevMonthDate = new Date();
  prevMonthDate.setMonth(today.getMonth() - 1);
  
  const prevMonthTransactions = allTransaction.filter(t => {
    const transDate = new Date(t.date);
    return transDate.getMonth() === prevMonthDate.getMonth() && 
           transDate.getFullYear() === prevMonthDate.getFullYear();
  });
  
  const prevMonthIncome = prevMonthTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const prevMonthExpense = prevMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const prevMonthBalance = prevMonthIncome - prevMonthExpense;
  const thisMonthBalance = thisMonthIncome - thisMonthExpense;
  
  // Calculate percentage changes for trends
  const calculateChange = (current, previous) => {
    if (previous === 0) return current > 0 ? 100 : 0;
    return Math.round((current - previous) / Math.abs(previous) * 100);
  };
  
  const incomeChange = calculateChange(thisMonthIncome, prevMonthIncome);
  const expenseChange = calculateChange(thisMonthExpense, prevMonthExpense);
  const balanceChange = calculateChange(thisMonthBalance, prevMonthBalance);
  
  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={3}>
        <DashboardSummaryCard 
          title="Total Balance"
          value={formatCurrency(balance)}
          description="Net balance across all accounts"
          percentage={Math.abs(balanceChange)}
          trend={balanceChange >= 0 ? 'up' : 'down'}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }        
          color="text-blue-600"
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <DashboardSummaryCard 
          title="Total Income"
          value={formatCurrency(totalIncome)}
          description="All time earnings"
          percentage={Math.abs(incomeChange)}
          trend={incomeChange >= 0 ? 'up' : 'down'}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11l5-5m0 0l5 5m-5-5v12" />
            </svg>
          }        
          color="text-green-600"
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <DashboardSummaryCard 
          title="Total Expenses"
          value={formatCurrency(totalExpense)}
          description="All time spending"
          percentage={Math.abs(expenseChange)}
          trend={expenseChange <= 0 ? 'up' : 'down'} // inverted for expenses - lower is better
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 13l-5 5m0 0l-5-5m5 5V6" />
            </svg>
          }        
          color="text-red-600"
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <DashboardSummaryCard 
          title="This Month"
          value={formatCurrency(thisMonthBalance)}
          description={`Income: ${formatCurrency(thisMonthIncome)}`}
          percentage={Math.min(Math.max(Math.abs(thisMonthBalance) / (thisMonthIncome || 1) * 100, 0), 100)}
          trend={thisMonthBalance >= 0 ? 'up' : 'down'}
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }        
          color="text-indigo-600"
        />
      </Grid>
    </Grid>
  );
};

export default DashboardSummary;
