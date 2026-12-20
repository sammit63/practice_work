import express from "express";

import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const app= express();

app.use(express.json());

//creation of dummy user for demo 

const user={
    id:101,
    email:"samm@gmail.com",
    password:"123456",

};

//login api
app.post("/login",(req,res)=>{
    const{email,password}=req.body;

    //check user credintial 
    if(email!==user.email || password!==user.password)
    {
        return res.status(401).json({
            message:"invalid email or password",
        });
    }
});

//generate a JWT token 
const token =jwt.sign(
    {userID:user.id,email:user.email},
    process.env.JWT_SECRET,
    {expiresIn:"15m"},

);
res.json()({
    message:"login sucess",
    token,

});
//authentication middleare 
const authenticateToken=(req,res,next)=>{
    const authHeader = req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({
            message:"Token not provider",
        });
    }
    jwt.verify(token,process.env.JWT_SECRET,(err,decoded)=>{
        if(err){
            return res.status(403).json({
                message:"Invalid or exprired token",
            });
        }
            req.user=decoded;
            next();        
    })
};
app.get("/profile",authenticateToken,(req,res)=>{
    res.json({

    })
})
