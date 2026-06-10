const Order = require("../model/orderModel");

exports.placeOrder = async (req, res) => {
  try {
    const { customerName, productName, price, address, phone, paymentMethod } = req.body;
    let deliveryType = "Cash on delivery";
    if (paymentMethod !== "COD") {
      deliveryType = "Prepaid";
    }
    

    const newOrder = new Order({
      customerName,
      productName,
      price,
      address,
      phone,
      paymentMethod,
      deliveryType,
      userId: req.user ? req.user._id : null
    });

    await newOrder.save();
    res.status(201).json({ message: "Order placed successfully", order: newOrder });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to place order", error: error.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ date: -1 });
    res.status(200).json({ orders });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to get orders", error: error.message });
  }
};
