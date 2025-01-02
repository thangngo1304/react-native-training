import mongoose from "mongoose";

const Schema = mongoose.Schema;

const ProductSchema = new Schema({
  title: {
    type: String,
  },
  price: {
    type: Number,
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
  condition: {
    type: String,
  },
  priceType: {
    type: String,
  },
  location: {
    type: String,
  },
});

mongoose.model("product", ProductSchema);

export const Product = mongoose.model("product");
