const mongoose=require("mongoose");
const connectDB= async()=>{

    try{
await  mongoose.connect("mongodb://localhost:27017/studentDB");
console.log("connection established");
     }
catch(error){
 console.log("Error in : ",error.message);
  process.exit(1);  
}
}
module.exports=connectDB;