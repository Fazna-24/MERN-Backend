const Trainer = require("../Models/trainer");


// ADD TRAINER

const addTrainer = async(req,res)=>{

    try{

        const {
            name,
            style,
            experience
        } = req.body;


        const trainer = new Trainer({

            name,
            style,
            experience

        });


        const savedTrainer = await trainer.save();


        res.status(201).json({

            message:"Trainer Added Successfully",

            data:savedTrainer

        });


    }

    catch(error){

        res.status(500).json({

            message:"Trainer not added",

            error:error.message

        });

    }

};





// GET TRAINERS

const getTrainers = async(req,res)=>{

    try{

        const trainers = await Trainer.find();


        res.status(200).json(trainers);


    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};





// DELETE TRAINER


const deleteTrainer = async(req,res)=>{


    try{


        await Trainer.findByIdAndDelete(
            req.params.id
        );


        res.status(200).json({

            message:"Trainer Deleted"

        });


    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};





module.exports={

    addTrainer,
    getTrainers,
    deleteTrainer

};