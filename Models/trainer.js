const mongoose = require("mongoose");


const trainerSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true
    },

    style:{
        type:String,
        required:true
    },

    experience:{
        type:String,
        required:true
    },

    createdAt:{
        type:Date,
        default:Date.now
    }

});


module.exports = mongoose.model(
    "trainer",
    trainerSchema
);