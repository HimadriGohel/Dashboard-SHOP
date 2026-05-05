const express = require("express");
const router = express.Router();

const controller = require("../controller/allController");

router.post("/signup", controller.postSignup);
router.post("/login", controller.postLogin);


router.get("/get-users" , controller.getUsers);

router.post("/logout" , controller.logoutprocess)

module.exports = router;