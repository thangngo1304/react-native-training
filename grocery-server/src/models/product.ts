import mongoose from "mongoose";

const Schema = mongoose.Schema;

const ProductSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
  },
  category: {
    type: String,
    enum: [
      "beverages",
      "bread & bakery",
      "vegetables",
      "fruit",
      "egg",
      "frozen veg",
      "homecare",
      "pet care",
    ],
  },
  image: {
    type: String,
  },
});

mongoose.model("product", ProductSchema);

export const Product = mongoose.model("product");
