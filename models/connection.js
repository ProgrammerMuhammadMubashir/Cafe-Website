import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config()


try {
    await mongoose.connect(process.env.MONGO_URL, {
        serverSelectionTimeoutMS: 15000,
        connectTimeoutMS: 15000
    });

    console.log("MongoDB connected successfully!");

} catch (error) {
    console.error("MONGODB CONNECTION FAILED");
    console.error(error);
}

export default mongoose