const express = require("express")

const activityController = require("../controller/activityControlller");

const activityRouter = express.Router();

activityRouter.post("/create-activity" , activityController.createActivity);

activityRouter.get("/get-All-activity" , activityController.getAllActivity);

activityRouter.delete("/delete-activity/:id" , activityController.deleteActivity);

module.exports = activityRouter;
