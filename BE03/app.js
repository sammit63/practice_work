import express from "express";
const app=express();

app.use((req,res,next)=>{
    console.log("Middle executed");
    next();  
})

app.get("/",(req,res)=>{
    res.send("Home Page");
})
app.listen(3001);


