const jwt= require("jsonwebtoken");
const blacklistModel= require("../models/blacklist.model.js");
async function authMiddleware(req,res,next){
    const token= req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Unauthorized access. No token provided"
        })
    }
    const isBlacklisted= await blacklistModel.findOne({token});
    if(isBlacklisted){
        return res.status(402).json({
            message: "Token is invalid. Please login again"
        })
    }
    
    try{
        const decoded= jwt.verify(token, process.env.JWT_SECRET);
        req.user= decoded;// user property of req is defined by us
        next();
    }catch(err){
        return res.status(401).json({
            message: "Unauthorized access. Invalid token"
        })
    }
}



module.exports= authMiddleware;