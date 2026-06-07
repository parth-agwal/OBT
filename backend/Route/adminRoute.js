const express = require('express');
const adminRoute = express.Router();
const adminModel = require('../models/adminModel')

adminRoute.get('',async(req, res) => {
    
    try {
        const ad = await adminModel.findOne();
        res.json({ msg: "Success", value: ad });
    } catch (err) {
        res.status(500).json({ msg: "Server error", error: err.message });
    }
});




adminRoute.post('',async(req,res)=>{
    const email = req.body.email
     const password = req.body.password
     
     const ad=await adminModel.findOne({email:email})
     if(ad && ad.password==password){
        return res.json({"msg":"Success"})
     }
     else{
        return res.json({"msg":"Failed"})
     }

     console.log(ad);
})



module.exports = adminRoute