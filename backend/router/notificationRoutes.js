const express = require("express");

const Controller = require("../controller/notificationController");

const notificationRoute = express.Router();

notificationRoute.get("/get-notification" , Controller.getNotification);

notificationRoute.put("/markallread-notification" ,Controller.markAllRead);

notificationRoute.delete("/delete-notification/:id", Controller.deleteNotification);

module.exports = notificationRoute;