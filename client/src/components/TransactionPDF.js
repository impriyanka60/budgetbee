import React from 'react';
// Using the global jsPDF from the script tags in index.html
// import { jsPDF } from 'jspdf';
// import 'jspdf-autotable';
import { Button } from './ui/Button';
import { toast } from 'react-toastify';

const TransactionPDF = ({ transactions, title = 'Transaction Report' }) => {  const generatePDF = () => {
    try {
      console.log("Generating PDF with transactions:", transactions);
      
      if (!transactions || !Array.isArray(transactions) || transactions.length === 0) {
        toast.warning("No transactions to export. Please add some transactions first.");
        return;
      }      // Initialize jsPDF (use A4 format, portrait) - using global jsPDF from the script tag
      // @ts-ignore - Using global jsPDF
      const doc = new window.jspdf.jsPDF('p', 'mm', 'a4');      if (typeof doc.autoTable !== 'function') {
        console.error('jspdf-autotable is not attached to jsPDF.');
        toast.error('PDF export failed: jspdf-autotable is not loaded. Check the console for more details.');
        console.log('doc object:', doc);
        console.log('window.jspdf:', window.jspdf);
        return;
      }
      console.log('jspdf-autotable is properly attached!');
      const currentDate = new Date().toLocaleDateString();
      
      // Add title
      doc.setFont("helvetica", "bold");
      doc.setFontSize(20);
      doc.text(title, 14, 22);
      
      // Add date
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      doc.text(`Generated on: ${currentDate}`, 14, 30);
      
      // Calculate summary safely
      let income = 0;
      let expense = 0;
      
      transactions.forEach(t => {
        try {
          if (t.type === 'income') {
            income += Number(t.amount) || 0;
          } else if (t.type === 'expense') {
            expense += Number(t.amount) || 0;
          }
        } catch (err) {
          console.warn("Error processing transaction:", t, err);
        }
      });
      
      const balance = income - expense;
      
      // Add summary with formatted currency
      const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
      
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text("Summary:", 14, 40);
      
      doc.setFont("helvetica", "normal");
      doc.setTextColor(0, 128, 0); // Green for income
      doc.text(`Income: ${formatter.format(income)}`, 14, 48);
      
      doc.setTextColor(220, 53, 69); // Red for expense
      doc.text(`Expense: ${formatter.format(expense)}`, 14, 56);
      
      doc.setTextColor(0, 0, 0); // Black for balance
      doc.text(`Balance: ${formatter.format(balance)}`, 14, 64);
      doc.setTextColor(0, 0, 0); // Reset text color
      
      // Create table data
      const tableColumn = ["Date", "Category", "Amount", "Type", "Reference", "Description"];
      const tableRows = [];
      
      transactions.forEach(transaction => {
        try {
          const tableRow = [
            transaction.date ? new Date(transaction.date).toLocaleDateString() : 'N/A',
            transaction.category || 'N/A',
            formatter.format(Number(transaction.amount || 0)),
            transaction.type || 'N/A',
            transaction.reference || '-',
            (transaction.description || '-').substring(0, 30) // Truncate long descriptions
          ];
          tableRows.push(tableRow);
        } catch (err) {
          console.warn("Error adding transaction to table:", transaction, err);
        }
      });
      
      // Add table
      doc.autoTable({
        startY: 72,
        head: [tableColumn],
        body: tableRows,
        headStyles: {
          fillColor: [59, 130, 246], // Primary blue color
          textColor: 255,
          fontStyle: 'bold',
        },
        alternateRowStyles: {
          fillColor: [240, 245, 255]
        },
        styles: {
          fontSize: 10,
          cellPadding: 3,
        },
        columnStyles: {
          0: { cellWidth: 25 }, // Date
          1: { cellWidth: 30 }, // Category 
          2: { cellWidth: 25 }, // Amount
          3: { cellWidth: 25 }, // Type
          4: { cellWidth: 30 }, // Reference
          5: { cellWidth: 'auto' } // Description (flexible width)
        },
        margin: { top: 10 }
      });
      
      // Add footer
      const pageCount = doc.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.text(`Page ${i} of ${pageCount} - Expense Tracker App`, 14, doc.internal.pageSize.height - 10);
      }
      
      // Save the PDF with a clean filename
      const cleanTitle = title.toLowerCase().replace(/\s+/g, '_');
      const cleanDate = currentDate.replace(/\//g, '-');
      doc.save(`${cleanTitle}_${cleanDate}.pdf`);
      
      toast.success("PDF report generated successfully!");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error(`Failed to generate PDF report: ${error.message}`);
    }
  };

  return (
    <div className="my-4">
      <Button 
        variant="default" 
        onClick={generatePDF}
        className="flex items-center space-x-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        <span>Download PDF Report</span>
      </Button>
    </div>
  );
};

export default TransactionPDF;
