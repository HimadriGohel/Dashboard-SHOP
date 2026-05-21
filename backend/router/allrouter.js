const express = require("express");
const router = express.Router();

const controller = require("../controller/allController");

router.post("/signup", controller.postSignup);

router.post("/login", controller.postLogin);

router.get("/get-users" , controller.getUsers);

router.put("/update-user/:id" , controller.updateusers);

router.delete("/delete-user/:id" , controller.deleteusers);

router.post("/logout" , controller.logoutprocess);

router.get("/getuser/count" , controller.getUserCount);

router.post("/change-password" , controller.changePassword);

module.exports = router;