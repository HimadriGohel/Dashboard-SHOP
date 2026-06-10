const Razorpay = require("razorpay");
require('dotenv').config();

console.log("KEY ID:", process.env.RAZORPAY_ID_KEY);
console.log("KEY SECRET:", process.env.RAZORPAY_SECRET_KEY);

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_ID_KEY,
  key_secret: process.env.RAZORPAY_SECRET_KEY,
});


module.exports = razorpay;