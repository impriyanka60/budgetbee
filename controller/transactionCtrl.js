const transactionModel=require("../models/transactionModel")
const moment=require("moment")
const getAlltransactions=async(req,res)=>{
    try{
        
    
        // Validate input
        const {frequency,selectedDate,type}=req.body
        const transactions= await transactionModel.find({
           ...(frequency !=='custom'?{
            date:{
                $gt : moment().subtract(Number(frequency),'d').toDate(),
         },
           } :{
                date:{
                  $gte : selectedDate[0],
                  $lte : selectedDate[1]
                }
           }),
            userid:req.body.userid,
            ...(type !=='all' && {type})
        });
        res.status(200).json(transactions);
    }
    catch(error){
        console.log(error);
        res.status(500).json(error)

    }

}
 /*const addtransactions=async(req,res)=>{
    try{
        
            
        const newtransaction = new transactionModel(req.body)
       // const transactions =  await transactionModel.findOne({amount,type,category,description,reference})
        await newtransaction.save()
        

        res.status(201).send("Transaction Created")
    }
    catch(error){
        console.log(error);
        res.status(500).json(error);
    }*/
    const addtransactions = async (req, res) => {
        try {
            const { date, category,type,userid,amount,reference,description } = req.body;
            
            if (!date   || !category || !type || !userid ) {
                return res.status(400).json({ message: "All fields are required." });
            }
    
            const newtransaction = new transactionModel(req.body);
            await newtransaction.save();
            res.status(201).json({ message: "Transaction added successfully", newtransaction });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };
    const deletetransaction=async(req,res)=>{
        try{
            const{transactionId}=req.body;
           const deletedTransaction= await transactionModel.findByIdAndDelete(transactionId);
            res.status(200).send("transaction deleted")

        }
        catch(error){
            console.log(error);
            res.status(500).json(error);
        }
    };
    const edittransaction=async(req,res)=>{
        try{
            const {transactionId,updateData}=req.body;
             const updatedTransaction= await transactionModel.findByIdAndUpdate(transactionId,updateData, { new: true }, { $set: updateData },);
             res.status(200).send("edited successfully")
        }
        catch(error){
            console.log(error);
            res.status(500).json(error)

        }
    }
    














module.exports={getAlltransactions,addtransactions,deletetransaction,edittransaction};