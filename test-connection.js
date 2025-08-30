const mongoose = require('mongoose');

const mongoURI = 'mongodb://localhost:27017/edunora-lms';

console.log('Attempting to connect to MongoDB...');

mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 30000,
    socketTimeoutMS: 45000,
    maxPoolSize: 1,
})
.then(() => {
    console.log('✅ Successfully connected to MongoDB!');
    console.log('Database:', mongoose.connection.db.databaseName);
    console.log('Host:', mongoose.connection.host);
    console.log('Port:', mongoose.connection.port);
    
    // List collections
    return mongoose.connection.db.listCollections().toArray();
})
.then((collections) => {
    console.log('📁 Collections in database:');
    collections.forEach(col => console.log('  -', col.name));
    
    mongoose.connection.close();
    console.log('Connection closed.');
})
.catch((error) => {
    console.error('❌ Connection failed:', error.message);
    process.exit(1);
});
