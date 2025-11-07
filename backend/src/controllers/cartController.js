import Product from "../models/Product.js";
import CartItem from "../models/CartItem.js";

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getCart = async (req, res) => {
  try {
    const items = await CartItem.find().populate("product");
    const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
    res.json({ items, total });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ error: "Product not found" });

    const existing = await CartItem.findOne({ product: productId });
    if (existing) {
      existing.qty += qty;
      await existing.save();
    } else {
      await CartItem.create({ product: productId, qty });
    }

    res.json({ message: "Added to cart" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    await CartItem.findByIdAndDelete(id);
    res.json({ message: "Item removed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const checkout = async (req, res) => {
  try {
    const { name, email } = req.body; // <-- Get from frontend/Postman

    const items = await CartItem.find().populate("product");
    const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

    // Clear cart after checkout
    await CartItem.deleteMany();

    res.json({
      message: "Checkout complete",
      customer: { name, email },
      total,
      timestamp: new Date(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

