import mongoose from 'mongoose';

import { ENV } from './env.js';

export const connectDB = async () => {
    try{
        if(!ENV.DB_URL){
            throw new Error('MongoDB connection string is missing. Please add it to the .env file')
        }
        const conn = await mongoose.connect(ENV.DB_URL)
        console.log("Connected to mongoDB", conn.connection.host)
    }catch(err){
        console.error("Error connecting to MongoDB:", err.message)
        process.exit(1)
    }
}
