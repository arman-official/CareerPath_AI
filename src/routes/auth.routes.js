const {Router}=require("express");
const {registerUser}= require("../controller/user.controller.js");


const  authRouter= Router();
/**
 * @route: /api/auth/register
 * @desc: Register a new user
 * @access: 
 */

authRouter.post("/register",registerUser);



module.exports= authRouter;