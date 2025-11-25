const express =require('express')
const app = express()
const mongoose = require('mongoose');
app.get("/",(req,res)=>{
    res.json({message:"ok.."})
})
app.use(express.json)
app.use(express.urlencoded({extended:true}))
aoo.use("/api/blog",require("./routes/blog.router"))

mongoose.connect("mongodb://localhost:27017/test")
.then(()=>console.log("mongoores running"))

app.listen(3000,()=>{
    console.log("server runiing")
})