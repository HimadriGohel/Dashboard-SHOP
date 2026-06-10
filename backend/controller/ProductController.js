const productmodel = require("../model/productModel");
const notificationModel = require("../model/notificationModel");

exports.postproduct = async (req, res) => {
  try {

    // console.log("body:", req.body);
    // console.log("file:", req.file);


    const { productName, productDetails, price, createdBy, userName } = req.body || {};

    const newProduct = await productmodel.create({
      productName,
      productDetails,
      price,
      Productimage: req.file ? req.file.originalname : null,
      createdBy
    });

    await notificationModel.create({
      message : `New Product added : ${productName}`,
      userName: userName || "Admin",
      isRead : false
    })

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

exports.updateproduct = async (req, res) => {
  try {
    const { id } = req.params;

    console.log("ID:", id);
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const updateData = {
      productName: req.body.productName,
      productDetails: req.body.productDetails,
      price: req.body.price,
    };

    // if image uploaded
    if (req.file) {
      updateData.Productimage = req.file.filename;
    }

    const updateproduct = await productmodel.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        returnDocument: "after", 
        runValidators: true
      }
    );

    if (!updateproduct) {
      return res.status(404).json({
        message: "product not found",
        success: false
      });
    }

    res.status(200).json({
      message: "product updated successfully",
      data: updateproduct
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "failed to update product"
    });
  }
};


exports.deleteproduct = async (req, res) => {
  try {
    const { id } = req.params;
 
    console.log("delete id:", id);
 
    const deletedProduct = await productmodel.findByIdAndDelete(id);
 
    console.log("deletedProduct:", deletedProduct);
  
    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found (nothing deleted)"
      });
    }
 
    res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });
 
  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Failed to delete product"
    });
  }
};


exports.getProductCount = async(req,res) =>{
  try{
   const count = await productmodel.countDocuments();
   res.status(200).json({
    message: "counting product",
    count : count,
    sucess : true

   })
  }catch(err){
   res.status(500).json({
    message: "not counting product",
    sucess : false
   })
  }
}

exports.getproductdashboard1 = async(req,res) =>{
  try{

    const userId = req.params.id;
    const product = await productmodel.find({
      createdBy : userId
    });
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

exports.getProductByUser = async(req,res) =>{
  try{
    const {userId} = req.body;
    const products = await productmodel.find({
      userId : userId
    })
    res.status(200).json({
      success: true,
      product: products
    })
  }catch(err){
    console.log(err);
    res.status(500).json({
      success: false,
      message : "server error"
    })
  }
}
