const express=require('express');
const authRoute=require('./routes/authRoutes.js')
const app=express();
app.use("/api",authRoute)
const port=3000;

//the sever is intilized
app.listen(port,()=>{
console.log(" Api running in port:"+ port);
});