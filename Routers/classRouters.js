const express = require("express");

const router = express.Router();


const {

addClass,
getClasses,
deleteClass

}=require("../Controllers/classController");




router.post(
"/add",
addClass
);



router.get(
"/all",
getClasses
);



router.delete(
"/delete/:id",
deleteClass
);



module.exports = router;