import express from "express";
import mongoose from "mongoose";
import AuthRouter from "./src/routes/auth";
import ProductRouter from "./src/routes/product";
import CartRouter from "./src/routes/cart";

require("dotenv").config();

const app = express();

app.get("/", (req, res) => {
  res.send("Products API running successfully.");
});

app.use("/auth", AuthRouter);
app.use("/products", ProductRouter);
app.use("/carts", CartRouter);

const MG_URL = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.2dajj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

mongoose
  .connect(MG_URL)
  .then(() => {
    console.log("MongoDB connected successfully.");
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
  });

export default app;
