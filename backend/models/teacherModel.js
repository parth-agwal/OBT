const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  Name: { type: String, required: true },    // fixed 'require' to 'required'
  email: { type: String, required: true },
  mobile: { type: String },
  DOB: { type: Date },
  Department: { type: String },
  Designation: { type: String },
  password: { type: String, required: true }, 
  username: { type: String, required: true }
  
});

const teacherModel = mongoose.model('teacher', teacherSchema);

module.exports = teacherModel;