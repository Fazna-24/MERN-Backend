const express = require("express");

const router = express.Router();


const {

addTrainer,
getTrainers,
deleteTrainer

}=require("../Controllers/trainerController");



router.post(
"/add",
addTrainer
);



router.get(
"/all",
getTrainers
);



router.delete(
"/delete/:id",
deleteTrainer
);



module.exports=router;