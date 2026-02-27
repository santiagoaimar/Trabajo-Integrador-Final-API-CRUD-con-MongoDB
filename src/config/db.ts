import mongoose from "mongoose";
import { env } from "../utils/env";

export const connectDB = async () => {
  if (!env.MONGO_URI) {
    throw new Error("Falta MONGO_URI en .env");
  }
  await mongoose.connect(env.MONGO_URI);
  console.log("✅ MongoDB conectado");
};