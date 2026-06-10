const razorpay = require("../config/razorpay");


exports.createOrder = async(req,res) =>{
  try{
     const options = {
      amount : 100 *100,
      currency : "INR",
      receipt : "receipt_1"
     }

     const order = await razorpay.orders.create(options);

     res.json(order);
  }
  catch(err){
    res.status(500).json(err);
  }
}