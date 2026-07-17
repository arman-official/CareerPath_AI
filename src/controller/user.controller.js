const userModel= require("../models/user.model.js");
const becrypt= require("bcryptjs");
const jwt= require("jsonwebtoken");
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
    const hashedpassword= await becrypt.hash(password,10);

    const newUser= await userModel.create({
        username,
        email,
        hashedpassword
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
    const isUser= userModel.findOne({
        email: email
    })
    // check if user exists and returns user object is exists

    if(!isUser){
        return res.status(400).json({
            message: "User with this email does not exist"
        })
    }
    const isPassCorrect= await becrypt.compare(password,isUser.password)

    const token= jwt.sign(
        {id: newUser._id,username: newUser.username},/*here _id is modngo object id*/
        process.env.JWT_SECRET,
        {expiresIn: "1d"}
    )
    
}

module.exports= {registerUser, loginUserController};