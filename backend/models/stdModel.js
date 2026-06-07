const mongoose = require('mongoose');

const stdSchema = new mongoose.Schema({
  fullname: { type: String, required: true },    // fixed 'require' to 'required'
  email: { type: String, required: true },
  mobile: { type: String },
  DOB: { type: Date },
  university: { type: String },
  Course: { type: String },
  username: { type: String, required: true },
  password: { type: String, required: true }, 
  
});

const stdModel = mongoose.model('std', stdSchema);

module.exports = stdModel;

