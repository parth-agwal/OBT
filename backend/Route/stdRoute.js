const express = require('express');
const router = express.Router();
const stdModel = require('../models/stdModel'); // apne folder structure ke hisaab se path adjust karen

// Register new student (Create)
router.post('/register', async (req, res) => {
  try {
    const { fullName, email, mobile, DOB, university, Course, username, password, confirmpassword } = req.body;

    // Simple validation example: password and confirmpassword match hone chahiye
    // if (password !== confirmpassword) {
    //   return res.status(400).json({ message: "Password and Confirm Password do not match" });
    // }

    // Check if user/email already exists (optional)
    const existingUser = await stdModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User with this email already exists" });
    }

    const newStudent = new stdModel({
      fullname:fullName,
      email,
      mobile,
      DOB,
      university,
      Course,
      username,
      password,
      confirmpassword
    });

    await newStudent.save();

    res.status(201).json({ message: "Registration successful", student: newStudent });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;