const mongoose = require("mongoose");


const activityModel = new mongoose.Schema({

  activityBy:{
    type : String,
    required : true
  },

  action :{
    type: String,
    required:true
  },

  status: {
    type:String,
    default : "success"
  }
}, { timestamps: true })

module.exports = mongoose.model("Activity" , activityModel);