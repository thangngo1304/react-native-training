import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import AuthRouter from "./src/routes/auth";
import ProductRouter from "./src/routes/product";
import CartRouter from "./src/routes/cart";

require("dotenv").config();

const main = async () => {
  const app = express();

  app.use(
    cors({
      origin: ["https://react-native-api-pied.vercel.app/"],
      methods: ["POST", "GET", "PATCH"],
      credentials: true,
    })
  );

  app.use(express.json());
  app.use(cors());
  app.use("/api/auth", AuthRouter);
  app.use("/api/products", ProductRouter);
  app.use("/api/carts", CartRouter);

  const MG_URL = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.2dajj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

  await mongoose.connect(MG_URL).then(() => {
    console.log("connect success");
  });

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log("sever started"));
};

main();
