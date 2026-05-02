const mongoose = require("mongoose");

require("dotenv").config();

const connectDB = async() =>{

  try{
  await mongoose.connect(process.env.DB_NAME);
  console.log("Database Connected")
  }
  catch(error){
   console.log("connection error" , error);
    process.exit(1);
  }
}

module.exports = connectDB;