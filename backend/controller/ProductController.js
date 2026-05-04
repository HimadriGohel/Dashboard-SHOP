const productmodel = require("../model/productModel");

exports.postproduct = async (req, res) => {
  try {

    console.log("body:", req.body);
    console.log("file:", req.file);

    const { productName, productDetails } = req.body || {};

    const newProduct = await productmodel.create({
      productName,
      productDetails,
      Productimage: req.file ? req.file.originalname : null
    });

    res.status(201).json({
      message: "product created successfully.",
      data: newProduct
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "failed to create product"
    });
  }
};


exports.getproduct = async(req,res) =>{
  try{
    const product = await productmodel.find();
    res.status(200).json({
      message : "hello",
      product
    })
  }
  catch(err){
  console.log(error);
  return res.status(500).json({ message: "server error" });
  }
}