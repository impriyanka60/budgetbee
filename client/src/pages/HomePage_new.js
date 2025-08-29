import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { DatePicker } from "antd";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAppContext } from "../components/layout/AppContext";
import { useTheme } from "../components/layout/ThemeContext";

import Layout from "../components/layout/Layout";
import Spinner from "../components/Spinner";
import DashboardSummary from "../components/DashboardSummary";
import TransactionTable from "../components/TransactionTable";
import TransactionFilters from "../components/TransactionFilters";
import TransactionModal from "../components/TransactionModal_new";
import Analytics from "../components/Analytics_new";
import DownloadCenter from "../components/DownloadCenter";

const { RangePicker } = DatePicker;

const HomePage = () => {
  // Get context at the very beginning
  const { activeTab: activeSection } = useAppContext();
  const { theme } = useTheme();
  
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [allTransaction, setAllTransaction] = useState([]);
  const [frequency, setFrequency] = useState("7");
  const [selectedDate, setSelectedDate] = useState([]);
  const [type, setType] = useState("all");
  const [viewData, setViewData] = useState("table");
  const [editable, seteditable] = useState(null);

  const [formData, setFormData] = useState({
    amount: "",
    type: "expense",
    category: "food",
    date: "",
    reference: "",
    description: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  // Get all transactions
  const getAlltransactions = async () => {
    try {
      const userString = localStorage.getItem("user");
      if (!userString) {
        console.error("No user found in localStorage");
        return;
      }
      
      const user = JSON.parse(userString);
      if (!user || !user._id) {
        console.error("Invalid user data in localStorage:", user);
        return;
      }
      
      setLoading(true);
      const res = await axios.post("/transactions/getAlltransactions", {
        userid: user._id,
        frequency,
        selectedDate,
        type,
      });
      setLoading(false);
      setAllTransaction(res.data);
      // Removing extra console.log to prevent clutter
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };  // useEffect hook for transactions
  useEffect(() => {
    try {
      getAlltransactions();
    } catch (error) {
      console.error("Error in transactions effect:", error);
      setLoading(false);
    }
  }, [frequency, selectedDate, type]);
  
  // Track active section changes
  useEffect(() => {
    // This will help us track when the sidebar navigation is working
    console.log("Active section changed to:", activeSection);
  }, [activeSection]);

  // Delete handler
  const handledelete = async (transactionId) => {
    try {
      setLoading(true);
      await axios.post("/transactions/deletetransaction", {
        transactionId,
      });
      setLoading(false);
      toast.success("Transaction deleted successfully!", {
        hideProgressBar: false,
        closeOnClick: true,
        draggable: true,
        theme: "colored",
      });
      getAlltransactions(); // Refresh the transactions after deletion
    } catch (error) {
      setLoading(false);
      console.log(error);
      toast.error("Error deleting transaction!", {
        hideProgressBar: false,
        closeOnClick: true,
        draggable: true,
        theme: "colored",
      });
    }
  };

  const handleEdit = (transaction) => {
    seteditable(transaction); // Set the transaction being edited
    setFormData({
      amount: transaction.amount,
      type: transaction.type,
      category: transaction.category,
      date: transaction.date.split("T")[0], // Format date for input,
      reference: transaction.reference,
      description: transaction.description,
    });
    setShowModal(true); // Open modal
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user || !user._id) {
        toast.error("User not found. Please log in again.", {
          hideProgressBar: false,
          closeOnClick: true,
          draggable: true,
          theme: "colored",
        });
        return;
      }

      console.log("Sending data:", { ...formData, userid: user._id });

      setLoading(true);
      if (editable) {
        // If editing, send an update request
        await axios.post("/transactions/edittransaction", {
          transactionId: editable._id,
          updateData: { ...formData, userid: user._id },
        });
        toast.success("Transaction updated successfully!", {
          hideProgressBar: false,
          closeOnClick: true,
          draggable: true,
          theme: "colored",
        });
      } else {
        await axios.post("/transactions/add-transactions", {
          ...formData,
          userid: user._id,
        });

        toast.success("Transaction added successfully!", {
          hideProgressBar: false,
          closeOnClick: true,
          draggable: true,
          theme: "colored",
        });
      }
      setLoading(false);
      setShowModal(false); // Close modal after submission
      seteditable(null);
      setFormData({
        amount: "",
        type: "expense",
        category: "food",
        date: "",
        reference: "",
        description: "",
      }); // Reset form
      getAlltransactions(); // Refresh transactions
    } catch (error) {
      setLoading(false);
      toast.error("Failed to add transaction!", {
        hideProgressBar: false,
        closeOnClick: true,
        draggable: true,
        theme: "colored",
      });
      console.error(error);
    }  };
  
  // Handler to respond to sidebar tab changes
  const handleTabChange = (tab) => {
    console.log('Tab changed to:', tab); // Debug log
    // No need to set active section - it's handled by context
    
    // When switching to analytics tab, update the viewData state
    if (tab === 'analytics') {
      setViewData('analytics');
    } else if (tab === 'transactions') {
      setViewData('table');
    }
  };  // Helper function to render correct content based on active section from context
  const renderContent = () => {
    if (!activeSection) {
      console.warn("Active section is undefined or null");
      return <div>Loading...</div>;
    }
    console.log("Rendering content for section:", activeSection);
    switch (activeSection) {      case 'dashboard':
        return (
          <>
            {/* Summary Cards */}
            <DashboardSummary allTransaction={allTransaction} />
            
            {/* Filters */}
            <TransactionFilters
              frequency={frequency}
              setFrequency={setFrequency}
              type={type}
              setType={setType}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              viewData={viewData}
              setViewData={setViewData}
              setShowModal={setShowModal}
            />
            
            {/* Transactions Table by default on dashboard */}
            <div className="mt-6">
              <TransactionTable
                allTransaction={allTransaction}
                handleEdit={handleEdit}
                handledelete={handledelete}
              />
            </div>
          </>
        );
        
      case 'transactions':
        return (
          <>
            {/* Filters */}
            <TransactionFilters
              frequency={frequency}
              setFrequency={setFrequency}
              type={type}
              setType={setType}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              viewData={viewData}
              setViewData={setViewData}
              setShowModal={setShowModal}
            />
            
            {/* Transactions Table */}
            <div className="mt-6">
              <TransactionTable
                allTransaction={allTransaction}
                handleEdit={handleEdit}
                handledelete={handledelete}
              />
            </div>
          </>
        );
        
      case 'analytics':
        return (
          <>
            {/* Filters */}
            <TransactionFilters
              frequency={frequency}
              setFrequency={setFrequency}
              type={type}
              setType={setType}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              viewData={viewData}
              setViewData={setViewData}
              setShowModal={setShowModal}
            />
            
            {/* Analytics View */}
            <div className="mt-6">
              <Analytics allTransaction={allTransaction} />
            </div>
          </>
        );
          case 'settings':
        return (
          <div className={`${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'} rounded-lg shadow p-6`}>
            <h2 className="text-2xl font-semibold mb-4">Settings</h2>
            <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Settings functionality will be available soon.</p>
          </div>
        );
          case 'support':
        return (
          <div className={`${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'} rounded-lg shadow p-6`}>
            <h2 className="text-2xl font-semibold mb-4">Support</h2>
            <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>Need help? Contact our support team at support@budgetbee.com</p>
          </div>
        );
        
      case 'download':
        return <DownloadCenter />;
        
      default:
        console.warn("Unknown active section:", activeSection);
        return (
          <>
            {/* Summary Cards */}
            <DashboardSummary allTransaction={allTransaction} />
            
            {/* Filters */}
            <TransactionFilters
              frequency={frequency}
              setFrequency={setFrequency}
              type={type}
              setType={setType}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              viewData={viewData}
              setViewData={setViewData}
              setShowModal={setShowModal}
            />
            
            {/* Transactions Table by default on dashboard */}
            <div className="mt-6">
              <TransactionTable
                allTransaction={allTransaction}
                handleEdit={handleEdit}
                handledelete={handledelete}
              />
            </div>
          </>
        );
    }
  };return (
    <Layout onTabChange={(tab) => {
      console.log("HomePage receiving tab change:", tab);
      if (tab && typeof tab === 'string') {
        handleTabChange(tab);
      } else {
        console.error("Invalid tab received in HomePage:", tab);
      }
    }}>
      {loading && <Spinner />}
      
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
            </h1>
            <p className="text-gray-600">Track and manage your finances</p>
          </div>
          <div>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-secondary-500 hover:bg-opacity-90 focus:outline-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Transaction
            </button>
          </div>
        </motion.div>        {/* Dynamic Content Based on Active Section */}
        <div>
          <p className="text-sm text-gray-500 mb-4">Active Section: {activeSection}</p>
          {renderContent()}
        </div>
      </div>

      {/* Transaction Modal */}
      <TransactionModal
        showModal={showModal}
        setShowModal={setShowModal}
        handleSubmit={handleSubmit}
        formData={formData}
        handleChange={handleChange}
        editable={editable}
      />
    </Layout>
  );
};

export default HomePage;
