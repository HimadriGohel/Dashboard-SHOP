const mongoose = require("mongoose");

const productModel =  new mongoose.Schema({
 productName : {
    type : String,
    required : true
  },
  productDetails :{
    type : String,
    required : true
  },
  price: {
    type: Number,
    required: true
  },
  Productimage :{
    type :String,
    required : true
  },
  createdBy : {
   type:mongoose.Types.ObjectId,
   required: true
  }

})

module.exports = mongoose.model('productDetails' , productModel);