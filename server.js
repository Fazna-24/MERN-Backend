 const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
require("dotenv").config();


const app = express();


// ================= MIDDLEWARE =================

app.use(express.json());

app.use(cors());




// ================= USER ROUTES =================


const userRoutes = require("./Routers/userRouters");


app.use(

    "/api/user",

    userRoutes

);






// ================= TRAINER ROUTES =================


const trainerRoutes = require("./Routers/trainerRouters");


app.use(

    "/api/trainer",

    trainerRoutes

);






// ================= CLASS ROUTES =================


const classRoutes = require("./Routers/classRouters");


app.use(

    "/api/class",

    classRoutes

);







// ================= MONGODB CONNECTION =================


mongoose

.connect(process.env.MONGO_URL)

.then(()=>{


    console.log(
        "MongoDB connected successfully"
    );


})

.catch((err)=>{


    console.log(

        "MongoDB not connected",

        err

    );


});








// ================= SERVER START =================


app.listen(5000,()=>{


    console.log(

        "Server is running on port 5000"

    );


});