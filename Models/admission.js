const mongoose = require("mongoose");


const admissionSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },


    email:{
        type:String,
        required:true
    },


    phone:{
        type:String,
        required:true
    },


    age:{
        type:String,
        required:true
    },


    danceClass:{
        type:String,
        required:true
    },


    address:{
        type:String,
        required:true
    },


    status:{
        type:String,
        default:"Pending"
    },


    createdAt:{
        type:Date,
        default:Date.now
    }


});


module.exports = mongoose.model(
    "admission",
    admissionSchema
);