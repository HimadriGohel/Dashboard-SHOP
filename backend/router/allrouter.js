const express = require("express");
const router = express.Router();

const controller = require("../controller/allController");

router.post("/signup", controller.postSignup);
router.post("/login", controller.postLogin);


router.get("/get-users" , controller.getUsers);

router.post("/createproduct" , controller.createproduct);
router.get("/fetchproduct" , controller.fetchallproducts);
router.put("/updateproduct/:id" , controller.updateproduct);
router.delete("/deleteproduct/:id" , controller.deleteProduct);


module.exports = router;