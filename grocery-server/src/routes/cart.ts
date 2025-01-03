import { Request, Response, Router } from "express";
import verifyToken from "../middleware/auth";
import { Cart } from "../models/cart";

const router = Router();

// router.get("/:id", verifyToken, async (req: Request, res: Response) => {
//   const { id } = req.params;

//   try {
//     const cart = await Cart.findById(id);
//     res.send(cart);
//   } catch (error) {}
// });

router.get("/", verifyToken, async (req: Request, res: Response) => {
  try {
    const cart = await Cart.find({ user: (req as any).userId }).populate(
      "user",
      ["password"]
    );
    res.send(cart);
  } catch (error) {}
});

router.patch("/:id", verifyToken, async (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData = req.body;

  try {
    const cart = await Cart.findById(id);
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    if (cart.user.toString() !== (req as any).userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const updatedCart = await Cart.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    res.status(200).json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

export default router;
