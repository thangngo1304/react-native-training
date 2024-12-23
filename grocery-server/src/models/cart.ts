import mongoose from "mongoose";

const Schema = mongoose.Schema;

const CartSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: "users",
  },
});

mongoose.model("cart", CartSchema);
export const Cart = mongoose.model("cart");
