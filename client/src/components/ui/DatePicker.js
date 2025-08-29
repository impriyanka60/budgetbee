import React from 'react';
import { DatePicker } from 'antd';
import { clsx } from 'clsx';

const CustomDatePicker = ({ 
  className,
  value,
  onChange,
  ...props
}) => {
  return (
    <DatePicker
      className={clsx(
        "w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400",
        className
      )}
      value={value}
      onChange={onChange}
      {...props}
    />
  );
};

export { CustomDatePicker };
