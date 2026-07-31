const mongoose = require("mongoose");


const classSchema = new mongoose.Schema({

    className:{
        type:String,
        required:true
    },


    danceStyle:{
        type:String,
        required:true
    },


    timing:{
        type:String,
        required:true
    },


    fees:{
        type:String,
        required:true
    },


    createdAt:{
        type:Date,
        default:Date.now
    }

});


module.exports = mongoose.model(
    "danceClass",
    classSchema
);