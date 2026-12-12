const express=require("express");
const router=express.Router();
const StudentModel=require("../models/StudentModel");


router.post(  "/postData" , async(req,res)=>{
try{
    const newData=await StudentModel.create(req.body);
    res.status(201).json({
        "msg":"Data Recieved",
        "datas":newData
    });
}
catch(error){
res.status(400).json({msg:error.message})
}

});

router.get("/getAllDatas",async(req,res)=>{
try{
const students = await StudentModel.find();

    res.json(students);
}
catch(error){
  res.status(500).json({
        message: error.message
    });
}

});

router.put("/:id", async (req, res) => {

    try {

        const updatedStudent = await StudentModel.findOneAndUpdate(
            {id: Number(req.params.id)},
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {

            return res.status(404).json({
                message: "Student Not Found"
            });

        }

        res.json({
            message: "Student Updated Successfully",
            data: updatedStudent
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});
router.delete("/:id", async (req, res) => {

    try {

        const deletedStudent = await StudentModel.findByIdAndDelete(
            req.params.id
        );

        if (!deletedStudent) {

            return res.status(404).json({
                message: "Student Not Found"
            });

        }

        res.json({
            message: "Student Deleted Successfully",
            data: deletedStudent
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });

    }

});

module.exports=router;

