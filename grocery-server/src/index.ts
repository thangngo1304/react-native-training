import express from "express";
import mongoose from "mongoose";
import AuthRouter from "./routes/auth";
import ProductRouter from "./routes/product";
import CartRouter from "./routes/cart";

require("dotenv").config();

const connectToDatabase = async (): Promise<void> => {
  const MG_URL = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.2dajj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

  try {
    await mongoose.connect(MG_URL, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("MongoDB connected successfully.");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

connectToDatabase();

const app = express();

app.use(express.json());

app.use("/api/auth", AuthRouter);
app.use("/api/products", ProductRouter);
app.use("/api/carts", CartRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("sever started"));
