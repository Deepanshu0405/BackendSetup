import dotenv from 'dotenv'; 
import mongoose from 'mongoose';
import { DB_Name } from "./constants.js"
import connectDB from './db/index.js';

dotenv.config({
  path : './.env'
});



connectDB()
.then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
  })
} )
.catch((err) => {
  console.log("Error occurred while connecting to the database:", err);
});