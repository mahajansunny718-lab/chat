const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/chatapp");
    console.log("DB Connected");
  } catch (err) {
    console.log("DB Error");
  }
}

module.exports = connectDB;