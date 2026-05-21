const mongoose = require("mongoose");

const signupModel = new mongoose.Schema({
  name:{
    type :"String",
    required: true
  },
  email:{
     type:"String",
     required : true
  },
  password:{
    type:"String",
    required : true
  },
  role:{
  type: String,
  default: "user"
  },
    resetToken:{
    type : String
    },
    
    resetTokenExpire:{
    type: Date
     }
});

module.exports = mongoose.model('Signup' , signupModel);