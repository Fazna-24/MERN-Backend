const Admission = require("../Models/admission");



// ADD ADMISSION


const addAdmission = async(req,res)=>{


try{


const {

name,
email,
phone,
age,
danceClass,
address

}=req.body;



const admission = new Admission({

name,
email,
phone,
age,
danceClass,
address

});



const savedAdmission = await admission.save();



res.status(201).json({

message:"Admission Submitted Successfully",

data:savedAdmission

});



}


catch(error){


res.status(500).json({

message:"Admission Failed",

error:error.message

});


}



};







// GET ALL ADMISSIONS


const getAdmissions = async(req,res)=>{


try{


const admissions = await Admission.find();


res.status(200).json(admissions);



}

catch(error){


res.status(500).json({

message:error.message

});


}


};







// UPDATE STATUS


const updateStatus = async(req,res)=>{


try{


const updated = await Admission.findByIdAndUpdate(

req.params.id,

{

status:req.body.status

},

{

new:true

}

);



res.status(200).json({

message:"Status Updated",

data:updated

});



}


catch(error){


res.status(500).json({

message:error.message

});


}


};







// DELETE ADMISSION


const deleteAdmission = async(req,res)=>{


try{


await Admission.findByIdAndDelete(

req.params.id

);



res.status(200).json({

message:"Admission Deleted"

});


}


catch(error){


res.status(500).json({

message:error.message

});


}



};






module.exports={

addAdmission,

getAdmissions,

updateStatus,

deleteAdmission

};