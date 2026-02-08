const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://theberlin2025:MyPass123@cluster0.nc4dsh1.mongodb.net/loginDB";

async function testConnection() {
  try {
    const client = new MongoClient(uri);
    await client.connect();
    console.log("✅ MongoDB Atlas Connected Successfully!");
    
    // Test database operations
    const db = client.db('loginDB');
    await db.collection('test').insertOne({ test: 'connection' });
    console.log("✅ Database operations working!");
    
    await client.close();
    console.log("✅ Connection closed successfully");
  } catch (error) {
    console.error("❌ Connection failed:", error.message);
  }
}

testConnection();
