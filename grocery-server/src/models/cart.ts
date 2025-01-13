import mongoose from "mongoose";

const Schema = mongoose.Schema;

const CartSchema = new Schema({
  cartItems: {
    type: Array,
  },
  userId: {
    type: String,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "users",
  },
});

mongoose.model("carts", CartSchema);
export const Cart = mongoose.model("carts");
