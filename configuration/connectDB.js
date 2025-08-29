const mongoose= require("mongoose");
const ConnectDB=async ()=>{
try{
    await mongoose.connect(process.env.MONGOURL);
    console.log(`server running on ${mongoose.connection.host}`.bgCyan.white);
}
catch(error){
console.log(`${error}`.bgRed)
}
}

module.exports =ConnectDB