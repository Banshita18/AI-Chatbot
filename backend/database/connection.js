import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const URI = process.env.MONGODB_URI;

export default async function connectedToDatabase () {
    try {
       await mongoose.connect(URI);
      console.log(" mongodb connected");
    } catch (error) {
        console.error(error);
      console.log("not connected error");
    }
}

