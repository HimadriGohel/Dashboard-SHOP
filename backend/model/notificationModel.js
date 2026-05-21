const mongoose = require("mongoose");


const notificationModel = new mongoose.Schema({

  message:{
    type: String,
    required : true

  },
  userName: {
    type: String,
    default: "Admin"
  },
  isRead:{
    type: Boolean,
    default : false
  },
  createdBy:{
    type:Date,
    default : Date.now
  }
})

module.exports = mongoose.model("Notification" , notificationModel);