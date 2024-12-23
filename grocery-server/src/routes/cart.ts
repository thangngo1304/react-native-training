import { Request, Response, Router } from "express";
import verifyToken from "../middleware/auth";
import { Cart } from "../models/cart";

const router = Router();

router.get("/", verifyToken, async (req: Request, res: Response) => {
  try {
    const cart = await Cart.find({ user: (req as any).userId }).populate(
      "user",
      ["password"]
    );
    res.json({ success: true, cart });
  } catch (error) {}
});

export default router;
