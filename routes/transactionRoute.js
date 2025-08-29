const express= require("express");
const { getAlltransactions, addtransactions,deletetransaction,edittransaction } = require("../controller/transactionCtrl");

//router object
const router= express.Router();
 

//routes
//add transactions Post method
router.post("/add-transactions",addtransactions);
//get transactions
router.post("/getAlltransactions",getAlltransactions);
//edit transaction
router.post("/edittransaction",edittransaction);
//delete transaction
router.post("/deletetransaction",deletetransaction);

module.exports=router;