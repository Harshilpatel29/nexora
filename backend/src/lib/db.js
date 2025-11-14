import mongoose from 'mongoose';

export const connectDB = async () =>{
    try{
        if (!process.env.MONGO_URI) {
            console.log("Error: MONGO_URI is not defined in environment variables");
            return;
        }
        
        console.log("Attempting to connect to MongoDB...");
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000, // Increase timeout to 10s
            connectTimeoutMS: 10000,
        });
        console.log(`✅ MongoDB Connected: ${mongoose.connection.host}`);
        console.log(`Database: ${mongoose.connection.name}`);
    }catch(error){
        console.log("❌ Error connecting to MongoDB:", error.message);
        console.log("Connection string (first 50 chars):", process.env.MONGO_URI?.substring(0, 50) + "...");
        console.log("\nPlease check:");
        console.log("1. MongoDB Atlas cluster is active and running");
        console.log("2. Your IP address is whitelisted in MongoDB Atlas Network Access");
        console.log("3. Connection string is correct");
        console.log("4. Internet connection is working");
        console.log("\nServer will continue running but database operations will fail.");
    }
}