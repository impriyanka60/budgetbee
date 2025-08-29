import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../components/layout/Layout";
import Spinner from "../components/Spinner";
import { DatePicker } from "antd";
import Analytics from "../components/Analytics";
import {toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const { RangePicker } = DatePicker;

//import Flatpickr from "react-flatpickr";
//import "flatpickr/dist/themes/material_blue.css";

const HomePage = () => {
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
  //get all transactions
  const getAlltransactions = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      setLoading(true);
      const res = await axios.post("/transactions/getAlltransactions", {
        userid: user._id,
        frequency,
        selectedDate,
        type,
      });
      setLoading(false);
      setAllTransaction(res.data);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  //use effecthook
  useEffect(() => {
    getAlltransactions();
  }, [frequency, selectedDate, type]);
  //delete handler
  const handledelete = async (transactionId) => {
    try {
      setLoading(true);
      await axios.post("/transactions/deletetransaction", {
         transactionId,
      });
      setLoading(false);
      toast.success("Transaction deleted successfully!",{hideProgressBar:false,closeOnClick:true,draggable:true,theme:"colored",});
      //alert("transaction deleted succesfully");
      getAlltransactions(); // Refresh the transactions after deletion
    } catch (error) {
      setLoading(false);
      console.log(error);
      //alert("error deleting transaction");
      toast.error("error deleting transaction!",{hideProgressBar:false,closeOnClick:true,draggable:true,theme:"colored",});
    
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
        //alert("User not found. Please log in again.");
        toast.error("User not found. Please log in again.",{hideProgressBar:false,closeOnClick:true,draggable:true,theme:"colored",});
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
       //alert("Transaction updated successfully");
       toast.success("Transaction updated successfully!",{hideProgressBar:false,closeOnClick:true,draggable:true,theme:"colored",});
       getAlltransactions();
      } 
     else{
      await axios.post("/transactions/add-transactions", {
        ...formData,
        userid: user._id,
      });
      
      //alert("Transaction added successfully");
      toast.success("Transaction added successfully!",{hideProgressBar:false,closeOnClick:true,draggable:true,theme:"colored",});
      getAlltransactions();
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
      //getAlltransactions(); // Refresh transactions
     }catch (error) {
      setLoading(false);
      //alert("Failed to add transaction");
      toast.error("Failed to add transaction!",{hideProgressBar:false,closeOnClick:true,draggable:true,theme:"colored",});
      console.error(error);
    }
  };

  return (
    <>
      <Layout>
        {loading && <Spinner />}
        <div className="filters">
          <div>
            <h6>
              <label>Select Frequency</label>
            </h6>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            >
              <option value="7">Last 1 week</option>
              <option value="30">Last 1 month</option>
              <option value="365">Last 1 year</option>
              <option value="custom">custom</option>
            </select>
            {frequency === "custom" && (
              <RangePicker
                value={selectedDate}
                onChange={(values) => setSelectedDate(values)}
              />
            )}
          </div>

          <div>
            <h6>
              <label>Select Type</label>
            </h6>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            {frequency === "custom" && (
              <RangePicker
                value={selectedDate}
                onChange={(values) => setSelectedDate(values)}
              />
            )}
          </div>
          <div className="switch-icons">
            {" "}
            <i
              className={`fa-solid fa-list mx-2 ${
                viewData === "table" ? "active-icon" : "inactive-icon"
              }`}
              onClick={() => setViewData("table")}
            ></i>
            <i
              className={`fa-solid fa-chart-area mx-2  ${
                viewData === "analytics" ? "active-icon" : "inactive-icon"
              } `}
              onClick={() => setViewData("analytics")}
            ></i>
          </div>

          <div className=" d-flex justify-content-end">
            <button
              style={{ background: "#ff1493", /* Deep Pink */
                color: "white",
                border: "none",
                borderradius: "40px",
                padding: "10px 20px",
                fontsize: "1em",
                fontweight:" bold",
                cursor: "pointer",
                transition: "0.3s ease-in-out"}}
              onClick={() => setShowModal(true)}
            >
              Add New
            </button>
          </div>
        </div>
        <div className="table-responsive">
          {viewData === "table" ? (
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Reference</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {allTransaction.length > 0 ? (
                  allTransaction.map((transaction) => (
                    <tr key={transaction._id}>
                      <td>{transaction.date}</td>
                      <td>${transaction.amount}</td>
                      <td
                        className={
                          transaction.type === "income"
                            ? "text-success"
                            : "text-danger"
                        }
                      >
                        {transaction.type.charAt(0).toUpperCase() +
                          transaction.type.slice(1)}
                      </td>
                      <td>{transaction.category}</td>
                      <td>{transaction.reference || "--"}</td>
                      <td>{transaction.description || "--"}</td>
                      <td className="text-center">
                        <i
                          className="fa-solid fa-edit text-primary mx-2"
                          style={{ cursor: "pointer" }}
                          onClick={() => handleEdit(transaction)}
                        ></i>
                        <i
                          className="fa-solid fa-trash text-danger"
                          style={{ cursor: "pointer" }}
                          onClick={() => handledelete(transaction._id)}
                        ></i>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No transactions found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          ) : (
            <Analytics allTransaction={allTransaction} />
          )}
        </div>
        {showModal && (
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            style={{ background: "rgba(0,0,0,0.5)" }}
          >
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Add Transaction</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>

                <div className="modal-body">
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label">amount</label>
                      <input
                        type="number"
                        className="form-control"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">type</label>
                      <select
                        className="form-select"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                      >
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">category</label>
                      <select
                        className="form-select"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                      >
                        <option value="salary">Salary</option>
                        <option value="bills">Bills</option>
                        <option value="movie">Movie</option>
                        <option value="food">Food</option>
                        <option value="project">Project</option>
                        <option value="medical">Medical</option>
                        <option value="fees">Fees</option>
                        <option value="tax">Tax</option>
                        <option value="tips">Tips</option>
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">date</label>
                      <input
                        type="date"
                        className="form-control"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">reference</label>
                      <input
                        type="text"
                        className="form-control"
                        name="reference"
                        value={formData.reference}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">description</label>
                      <input
                        type="text"
                        className="form-control"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="d-flex justify-content-end">
                      <button type="submit" className="btn btn-primary">
                        Save
                      </button>
                    </div>
                  </form>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </Layout>
    </>
  );
};

export default HomePage;
