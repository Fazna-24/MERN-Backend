const DanceClass = require("../Models/class");



// ADD CLASS

const addClass = async(req,res)=>{


try{


const {

className,
danceStyle,
timing,
fees

}=req.body;



const newClass = new DanceClass({

className,
danceStyle,
timing,
fees

});



const savedClass = await newClass.save();



res.status(201).json({

message:"Class Added Successfully",

data:savedClass

});



}

catch(error){


res.status(500).json({

message:"Class not added",

error:error.message

});


}


};







// GET ALL CLASSES


const getClasses = async(req,res)=>{


try{


const classes = await DanceClass.find();


res.status(200).json(classes);



}

catch(error){


res.status(500).json({

message:error.message

});


}


};






// DELETE CLASS


const deleteClass = async(req,res)=>{


try{


await DanceClass.findByIdAndDelete(

req.params.id

);



res.status(200).json({

message:"Class Deleted Successfully"

});



}

catch(error){


res.status(500).json({

message:error.message

});


}



};





module.exports={

addClass,
getClasses,
deleteClass

};