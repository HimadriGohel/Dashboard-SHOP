const express = require("express");

const userRouter = express.Router();

const controller = require("../controller/userController")

userRouter.post("/add-user" , controller.addUser);

userRouter.post("/forget-password" , controller.forgetPassword);

userRouter.post("/reset-password" , controller.resetPassword);

module.exports = userRouter