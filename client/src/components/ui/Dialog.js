import React from 'react';
import { 
  Dialog as MuiDialog, 
  DialogContent as MuiDialogContent,
  DialogTitle as MuiDialogTitle,
  DialogActions
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { clsx } from 'clsx';

const StyledDialog = styled(MuiDialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(3),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(2),
  },
}));

const StyledDialogTitle = styled(MuiDialogTitle)(({ theme }) => ({
  fontSize: '1.25rem',
  fontWeight: 600,
  padding: theme.spacing(3),
}));

// ------------------ Public API ----------------------

const Dialog = ({ children, open, onOpenChange, ...props }) => {
  return (
    <StyledDialog 
      open={open} 
      onClose={() => onOpenChange(false)}
      maxWidth="sm"
      fullWidth
      {...props}
    >
      {children}
    </StyledDialog>
  );
};

const DialogTrigger = ({ children, onClick, className, ...props }) => {
  return (
    <div onClick={onClick} className={clsx(className)} {...props}>
      {children}
    </div>
  );
};

const DialogContent = ({ children, className, ...props }) => {
  return (
    <MuiDialogContent className={clsx('relative', className)} {...props}>
      {children}
    </MuiDialogContent>
  );
};

const DialogHeader = ({ className, ...props }) => (
  <div
    className={clsx(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      className
    )}
    {...props}
  />
);

const DialogFooter = ({ className, ...props }) => (
  <DialogActions
    className={clsx(
      "flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
);

const DialogTitle = ({ className, children, ...props }) => (
  <StyledDialogTitle
    className={clsx(className)}
    {...props}
  >
    {children}
  </StyledDialogTitle>
);

const DialogDescription = ({ className, ...props }) => (
  <p
    className={clsx("text-sm text-gray-500 mt-1", className)}
    {...props}
  />
);

export {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
