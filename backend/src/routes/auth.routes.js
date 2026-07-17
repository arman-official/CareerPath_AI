const {Router}=require("express");
const {registerUser,loginUserController,logoutUserController}= require("../controller/user.controller.js");
const authMiddleware= require("../middleware/auth.middleware.js");
const {getMeController}= require("../controller/user.controller.js");

const  authRouter= Router();
/**
 * @route: /api/auth/register
 * @desc: Register a new user
 * @access: 
 */

authRouter.post("/register",registerUser);

/**
 * @route: /api/auth/login
 * @desc: Login a user
 * @access: Public
 */
authRouter.post("/login",loginUserController);

/**
 * @route: /api/auth/logout
 * @desc: Logout a user
 * @access: Public
 */
authRouter.get("/logout",logoutUserController);

/**
 * @route: /api/auth/get-me
 * @desc: Get the logged in user details
 * @access: Private
 */

authRouter.get("/get-me",authMiddleware,getMeController);
module.exports= authRouter;