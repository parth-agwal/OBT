const express = require('express');
const mongoose = require('mongoose')

const dotenv = require('dotenv');
const cors = require('cors');

const adminRoute = require('./Route/adminRoute');
const stdRoute = require('./Route/stdRoute');
const db = require('./helper/db'); // mongoose connection file

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173"
}));


app.use('/api/admin', adminRoute);
app.use('/api/std', stdRoute);  // Fix: added leading '/' in route path

const port = process.env.PORT || 5000;

app.listen(port, () => console.log(`server running on ${port}`));