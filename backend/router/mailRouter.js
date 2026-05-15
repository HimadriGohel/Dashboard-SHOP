const express = require("express");

const mailRouter = express.Router();

const mailController = require("../controller/mailController")

mailRouter.post("/send-welcome" , mailController.sendwelcomeemail);

module.exports = mailRouter;