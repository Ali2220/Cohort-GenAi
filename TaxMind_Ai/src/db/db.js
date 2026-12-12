const mongoose = require("mongoose");

async function connectDB() {
  const connection = await mongoose.connect(process.env.MONGODB_URI);

  console.log(`MongoDB Connected: ${connection.connection.host}`);
}

module.exports = connectDB;
