const mongoose=require("mongoose");
const studentSchema= new mongoose.Schema({
   id: {
  type:Number,
required:true
    },
name:{
    type:String,
    required:true
},
depart:{
    type:String,
    required:true
},
age:{
    type:Number,
    required:true
}

});

const StudentModel=mongoose.model("StudentModels",studentSchema);
module.exports=StudentModel;