const express=require('express');
const app=express();
const port=3000;

//the sever is intilized
app.listen(port,()=>{
console.log(" Api running in port:"+ port);
});