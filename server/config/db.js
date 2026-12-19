const mongoose = require('mongoose');

async function connectDB() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri || !mongoUri.trim()) {
    throw new Error('MONGODB_URI is not configured in server/.env');
  }

  const connection = await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log(
    `MongoDB Atlas connected (readyState: ${connection.connection.readyState}, db: ${connection.connection.name})`
  );

  return connection;
}

module.exports = connectDB;
