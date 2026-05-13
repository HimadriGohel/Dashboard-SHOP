const express = require("express");

const userRouter = express.Router();

const controller = require("../controller/userController")

userRouter.post("/add-user" , controller.addUser);

module.exports = userRouter