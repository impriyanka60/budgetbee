
const userModel=require("../models/userModel");


//login callback
const loginController=async(req,res)=>{
    try{
        const{email,password}=req.body;
        const user= await userModel.findOne({email,password})
        if(!user){
             return res.status(404).send("user not found")
        }
        else{
            res.status(200).json({
                success:true,
                user,

            })
        }

    }
    catch(error){
        res.status(400).json({
            success:false,
            error,
        })

    }

}
//register callback
const registercontroller=async(req,res)=>{
    try{
        const newuser= new userModel(req.body);
        await newuser.save();
        res.status(201).json({
            success:true,
            newuser,

        });

    }
    catch(error){
        res.status(400).json({
            success:false,
            error,
        });

    }

}
module.exports={loginController,registercontroller};