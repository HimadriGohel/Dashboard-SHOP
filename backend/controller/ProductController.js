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

exports.updateproduct = async(req,res) =>{
  try{
    const { id }= req.params;
    const body = req.body;

    const updateproduct = await productmodel.findByIdAndUpdate(
      id,
      {
        $set : body
      },
      {
      new: true,
      runValidators : true
      }
    );

    if(!updateproduct){
      res.status(404).json({
        message: "product not found",
        sucess : false
      })
    }

    res.status(200).json({
      message: "product update sucessfully",
      data : updateproduct
    })
  }catch(err){
    console.log(err);
    res.status(500).json({
      message: "failed to update product"
    })
  }
}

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