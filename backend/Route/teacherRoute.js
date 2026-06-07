const express = require('express');
const teacherModel = require('backend/models/teacherModel.js');
const router = express.Router();



router.post('/register', async (req, res) => {
  try {
    const { Name, email, mobile, DOB,  Department, Designation,password,username} = req.body;
    const existingUser = await teacherModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User with this email already exists" });
    }
const newTeacher = new teacherModel({
      Name,
      email,
      mobile,
      DOB,
      username,
     Department,
    Designation,
      password
  
    });

    await newTeacher.save();

    res.status(201).json({ message: "Registration successful", student: newStudent });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;