const express= require("express");

const interviewRouter= express.Router();
const authMiddleware= require("../middleware/auth.middleware.js");
const interviewController= require("../controller/interview.controller.js");

interviewRouter.post("/",authMiddleware.authUser, interviewController.generateInterViewReportController);

module.exports= interviewRouter;