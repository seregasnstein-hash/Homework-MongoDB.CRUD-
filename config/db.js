require("dotenv").config();

const mongoose = require("mongoose");

const uri = process.env.MONGO_URI;
   
async function connectDB() {
  await mongoose.connect(uri);
  console.log("MongoDB подключена");
}

module.exports = connectDB;
