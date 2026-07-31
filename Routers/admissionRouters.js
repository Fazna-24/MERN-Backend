const express = require("express");

const router = express.Router();



const {

addAdmission,
getAdmissions,
updateStatus,
deleteAdmission

}=require("../Controllers/admissionController");





router.post(

"/add",

addAdmission

);





router.get(

"/all",

getAdmissions

);





router.put(

"/status/:id",

updateStatus

);





router.delete(

"/delete/:id",

deleteAdmission

);





module.exports = router;