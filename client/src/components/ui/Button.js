import React from 'react';
import { Button as MuiButton } from '@mui/material';
import { clsx } from 'clsx';

// Map of variant styles
const variantStyles = {
  default: "bg-primary-500 text-white hover:bg-primary-600",
  destructive: "bg-red-500 text-white hover:bg-red-600",
  outline: "border border-gray-200 bg-white hover:bg-gray-100 hover:text-gray-900",
  subtle: "bg-gray-100 text-gray-900 hover:bg-gray-200",
  ghost: "hover:bg-gray-100 hover:text-gray-900",
  link: "underline-offset-4 hover:underline text-primary-500",
};

// Map of size styles
const sizeStyles = {
  default: "h-10 py-2 px-4",
  sm: "h-9 px-3 rounded-md",
  lg: "h-11 px-8 rounded-md",
  icon: "h-10 w-10",
};

// Define the buttonVariants function
const buttonVariants = ({ variant = "default", size = "default" }) => {
  return clsx(
    "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variantStyles[variant],
    sizeStyles[size]
  );
};

const Button = ({ 
  className, 
  variant = "default", 
  size = "default", 
  children,
  ...props 
}) => {
  return (
    <button
      className={clsx(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  );
};

export { Button, buttonVariants };
