const mongoose = require("mongoose");

const userModel = new mongoose.Schema({

   customerId: {
        type: String,
        required: true,
        unique: true 
    },

   name :{
    type : String,
    required : true
   },

   email: {
    type: String ,
    required : true
   },

   password : {
    type: String,
    required: true
   },

      role: {
        type: String,
        enum: ['customer', 'superadmin'], 
        default: 'customer' 
    },
    createdAt: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("users" , userModel);
