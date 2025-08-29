const express= require("express");
const { loginController, registercontroller } = require("../controller/userController");
//router object
const router= express.Router()
 

//routers
router.post("/login",loginController)
router.post("/register",registercontroller)
module.exports=router