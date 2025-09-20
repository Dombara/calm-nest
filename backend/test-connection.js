const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

async function testConnection() {
  try {
    console.log('🔄 Testing MongoDB Atlas connection...');
    console.log('📍 Connection string preview:', process.env.MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'));
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      family: 4
    });

    console.log('✅ MongoDB Atlas Connection Successful!');
    console.log('📊 Database:', conn.connection.name);
    console.log('🌐 Host:', conn.connection.host);
    
    // Test a simple operation
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📁 Available collections:', collections.length);
    
    await mongoose.connection.close();
    console.log('🔄 Connection closed successfully');
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    
    // Provide specific troubleshooting tips
    if (error.message.includes('IP')) {
      console.log('\n💡 Solution: Add your current IP address to MongoDB Atlas whitelist:');
      console.log('   1. Go to MongoDB Atlas Dashboard');
      console.log('   2. Click on "Network Access" in the left sidebar');
      console.log('   3. Click "Add IP Address"');
      console.log('   4. Click "Add Current IP Address"');
      console.log('   5. Click "Confirm"');
    } else if (error.message.includes('authentication')) {
      console.log('\n💡 Solution: Check your username and password in the connection string');
    } else if (error.message.includes('ENOTFOUND')) {
      console.log('\n💡 Solution: Check your internet connection and the cluster URL');
    }
    
    process.exit(1);
  }
}

testConnection();