 const User = require("../Models/user");

// ====================== SIGNUP ======================

const signupUser = async (req, res) => {

    try {
        console.log(req.body);

        const {
            name,
            email,
            phone,
            password,
            confirmPassword
        } = req.body;


        // Check Empty Fields

        if (
            !name ||
            !email ||
            !phone ||
            !password ||
            !confirmPassword
        ) {

            return res.status(400).json({
                message: "Please fill all fields"
            });

        }


        // Password Check

        if (password !== confirmPassword) {

            return res.status(400).json({
                message: "Passwords do not match"
            });

        }


        // Email Already Exists

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                message: "Email already exists"
            });

        }


        // Create User

        const newUser = new User({

            name,
            email,
            phone,
            password,
            role: "user"

        });


        const savedUser = await newUser.save();


        res.status(201).json({

            message: "User Registered Successfully",

            data: savedUser

        });

    }

    catch (error) {

        res.status(500).json({

            message: "User Registration Failed",

            error: error.message

        });

    }

};



const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({
                message: "Please fill all fields"
            });

        }

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        if (user.password !== password) {

            return res.status(401).json({
                message: "Invalid Password"
            });

        }

        res.status(200).json({

            message: "Login Successful",

            user: {

                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role

            }

        });

    }

    catch (error) {

        res.status(500).json({

            message: "Login Failed",

            error: error.message

        });

    }

};

module.exports = {

    signupUser,
    loginUser

};