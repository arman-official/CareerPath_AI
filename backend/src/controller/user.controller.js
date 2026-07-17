const userModel= require("../models/user.model.js");
const becrypt= require("bcryptjs");
const jwt= require("jsonwebtoken");
const blacklistModel= require("../models/blacklist.model.js");



/**
 * @route: /api/auth/register
 * @desc: Register a new user
 * @access: Public
*/
async function registerUser(req,res){
    const {username,email,password}= req.body;
    
    if(!username || !email || !password){
        return res.status(400).json({
            message: "Please provide all required fields"
        })
    }
    const isUserExists= await userModel.findOne({
        $or: [{email},{username}]
    })
    if(isUserExists){
        return res.status(400).json({
            message: "User with this email or username already exists"
        })
    }
    const hashedpass= await becrypt.hash(req.body.password,10);

    const newUser= await userModel.create({
        username,
        email,
        password: hashedpass
    })
    const token= jwt.sign(
        {id: newUser._id,username: newUser.username},/*here _id is modngo object id*/
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )
    // now convert token to cookie and send it to client
    res.cookie("token",token);
    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email
        }
    })

}

/**
 * loginUserController
 * @route: /api/auth/login
 * @desc: Login a user
 * @access: Public
 */

const loginUserController= async (req,res)=>{
    const {email,password}= req.body;

    if(!email || !password){
        return res.status(400).json({
            message:"email and password is missing"
        })
    }
    const isUser= await userModel.findOne({
        email: email
    })
    // check if user exists and returns user object is exists

    if(!isUser){
        return res.status(400).json({
            message: "User with this email does not exist"
        })
    }
    const isPassCorrect= await becrypt.compare(password,isUser.password)
    if (!isPassCorrect) {
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }
    const token= jwt.sign(
        {id: isUser._id,username: isUser.username},/*here _id is modngo object id*/
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )
    res.cookie("token",token);
    res.status(200).json({
        message: "User logged in successfully",
        user:{
            id: isUser._id,
            username: isUser.username,
            email: isUser.email
        }
    })
}


// const cookieParser= require("cookie-parser");
// const express= require("express");
// const app= express();
// app.use(cookieParser());


async function logoutUserController(req,res){
        const token= req.cookies.token;

        if(!token){
            return res.status(400).json({
                message: "No token found to logout"
            })
        }
        if(token){
            // add token to blacklist
            await blacklistModel.create({token});
            res.clearCookie("token");
            return res.status(200).json({
                message: "User logged out successfully"
            })
        }
    }

async function getMeController(req,res){
    const user= await userModel.findById(req.user.id)

    res.status(200).json({
        message: "User details fetched successfully",
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

module.exports= {registerUser, loginUserController, logoutUserController, getMeController};