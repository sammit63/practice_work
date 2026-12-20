// session 37  CRUD mongoDB database using mongoose and express
import mongoose from "mongoose";
import express from "express";

const app=express();

await mongoose.connect("mongodb://localhost:27017/schoolDB"),{
    serverSelectionTimeoutMS:5000,
};

const userSchema = new mongoose.Schema({
    name:String,
    age: Number,

})

const User= mongoose.model("practice",userSchema)

await User.create({
    name:"hritik",
    age:26,
});

app.listen(3000,()=>{
    console.log("server connected")
})