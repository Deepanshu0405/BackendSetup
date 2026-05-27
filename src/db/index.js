import mongoose from "mongoose";
import {DB_Name} from "../constants.js";



const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected !! Host: ", connectionInstance.connection.host);
  } catch (error) {
    console.log("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};


export default connectDB;