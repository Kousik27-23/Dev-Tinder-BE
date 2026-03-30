const express= require('express');

const app= express();

app.use("/user",(req,res,next)=>{
    // res.send("Hello from the server")
    next();
},
(req, res) =>{
    res.send("respond 2")
}
);

app.listen(3000,()=>{
    console.log("Server is successfully listening on port 3000")
});