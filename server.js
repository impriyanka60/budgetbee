const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const colors = require('colors');
const connectDB=require('./configuration/connectDB');

// Config env file
dotenv.config();
//call database
connectDB();

// Initialize express app
const app = express();

// Middleware
app.use(morgan("dev"));
app.use(express.json());  // Fixed: Added parentheses
app.use(cors());

// Routes
app.use("/api/v1/users", require("./routes/userRoute"))
// transaction routes
app.use("/api/v1/transactions",require("./routes/transactionRoute"))

// Port
const PORT =  8080||process.env.PORT ; // Fixed: Corrected the port assignment

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`.yellow.bold);
});
