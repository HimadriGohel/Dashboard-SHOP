const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Types.ObjectId,
    ref: 'users',
    required: false
  },
  customerName: {
    type: String,
    required: true
  },
  productName: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  paymentMethod: {
    type: String,
    required: true
  },
  paymentStatus: {
    type: String,
    default: "COMPLETE"
  },

  deliveryType: {
    type: String,
    default: "Cash on delivery"
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("orders", orderSchema);
