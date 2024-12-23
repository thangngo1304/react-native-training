import { Request, Response, Router } from "express";
import { Product } from "../models/product";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const products = await Product.find();
    res.json({ success: true, products });
  } catch (error) {}
});

export default router;
