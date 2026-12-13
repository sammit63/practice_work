import express from "express";

const app=express();
app.get("/",(req,res)=>{
    res.send("home ")
});

app.get("/about",(req,res)=>{
    res.send("about page")

});
app.post("/user",(req,res)=>{
    res.send("creating a new user");
});
app.put("/user/:id",(req,res)=>{
    res.send(`updating user with ID${req.params.is}`);
});
app.delete("/user/:id",(req,res)=>{
    res.send(`data deleted for ID${req.params.id}`)
});

app.listen(3000,()=>{
    console.log("server started ")
});
   