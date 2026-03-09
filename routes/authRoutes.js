const express=require('express');
const route=express.Router();

route.get('/user',(req,res)=>{
    res.send("i am user");

});

module.exports = route