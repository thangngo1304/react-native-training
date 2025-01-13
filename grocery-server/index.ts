import express from "express";
import AuthRouter from "./src/routes/auth";
import ProductRouter from "./src/routes/product";
import CartRouter from "./src/routes/cart";
import { connectToDatabase } from "./db";

require("dotenv").config();

const app = express();

app.get("/", (req, res) => {
  res.send("Products API running successfully.");
});

app.use("/auth", AuthRouter);
app.use("/products", ProductRouter);
app.use("/carts", CartRouter);

const MG_URL = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.2dajj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

app.use(async (req, res, next) => {
  try {
    await connectToDatabase();
    next();
  } catch (error) {
    res.status(500).json({ message: "Database connection failed." });
  }
});

export default app;
