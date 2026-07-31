 const express = require("express");

const router = express.Router();

const {
    signupUser,
    loginUser
} = require("../Controllers/userController");


// Signup API
router.post("/signup", signupUser);


// Login API
router.post("/login", loginUser);


module.exports = router;