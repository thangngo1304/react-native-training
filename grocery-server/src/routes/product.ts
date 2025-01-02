import { Request, Response, Router } from "express";
import { Product } from "../models/product";

const router = Router();

router.get("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const products = await Product.findById(id);
    res.send(products);
  } catch (error) {}
});

router.get("/", async (req: Request, res: Response) => {
  try {
    const products = await Product.find();
    res.send(products);
  } catch (error) {}
});

export default router;
