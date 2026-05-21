const express = require("express");
const router1 = express.Router();

const uploads = require("../middlwware/uploads")

const productController = require("../controller/ProductController");

router1.post("/create-product", uploads.single('productimages') , productController.postproduct);

router1.get("/get-product" , productController.getproduct);

router1.put("/update-product/:id" , uploads.single('productimages'), productController.updateproduct);

router1.delete("/delete-product/:id" , productController.deleteproduct);

router1.get("/getproduct/count" , productController.getProductCount);

router1.get("/get-product/:id" , productController.getproductdashboard1);

router1.get("/ger-product/:userid" , productController.getProductByUser)

module.exports = router1;