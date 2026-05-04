const express = require("express");
const router1 = express.Router();

const uploads = require("../middlwware/uploads")

const productController = require("../controller/ProductController");

router1.post("/create-product", uploads.single('productimages') , productController.postproduct);

router1.get("/get-product" , productController.getproduct);

module.exports = router1;