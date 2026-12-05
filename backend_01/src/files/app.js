// path module 
import fs from "node:fs" ;
import path from "path";

const filepath=path.join("src","files","data.txt");
console.log(filepath)

// path format 

const filepath_2=path.format({
    dir:"src\file",
    base:"data.txt",
});
console.log(filepath_2);

// path.watch

fs.watch("./data.txt",(eventType,fileName)=>{
    console.log("Event",eventType);
    console.log("file",fileName);
    
})
console.log("watching data.txt");
