import mongoose from "mongoose";
const MONGODB_UR = process.env.MONGODB_URI as string;
export async function DBLink(): Promise<void>{
  try {
     await mongoose.connect(MONGODB_UR)
     console.log("Connected")
  } catch (error) {
    console.log("Check connection")
  }
}



