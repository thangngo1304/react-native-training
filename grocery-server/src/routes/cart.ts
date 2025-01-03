import { Request, Response, Router } from "express";
import verifyToken from "../middleware/auth";
import { Cart } from "../models/cart";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  const { items, userId } = req.body;

  try {
    const newCart = new Cart({
      user: (req as any).userId,
      userId,
      items,
    });

    await newCart.save();

    res.send(newCart);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

router.get("/", async (req: Request, res: Response) => {
  try {
    const carts = await Cart.find().select("-__v");
    res.send(carts);
  } catch (error) {}
});

router.patch("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData = req.body;

  try {
    const cart = await Cart.findById(id);
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const updatedCart = await Cart.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    res.send(updatedCart);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

export default router;
