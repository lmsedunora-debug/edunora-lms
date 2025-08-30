const mongoose = require ("mongoose");

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/edunora-lms';
//MONGODB_URI = 'mongodb://oraclelms56:nqEkz4QDJGm5kiVh@<hostname>/?ssl=true&replicaSet=atlas-bfvn73-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0'

// track the connection
let isConnected = false;
 const connectToDataBase = async () => {
  mongoose.set("strictQuery", true);
  if (isConnected) {
    console.log("DB connected already");
    return;
  }
  try {
    await mongoose.connect(MONGODB_URI, {
      connectTimeoutMS: 60000,
      socketTimeoutMS: 60000,
      serverSelectionTimeoutMS: 60000,
      maxPoolSize: 10,
      minPoolSize: 1,
      family: 4, // Force IPv4
    });
    isConnected = true;
  } catch (error) {
    console.log(error);
  } 
}
  module.exports = connectToDataBase;