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
  Productimage :{
    type :String
  }
})

module.exports = mongoose.model('productDetails' , productModel);