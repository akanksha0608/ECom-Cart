import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  { name: "Wireless Mouse", price: 799 },
  { name: "Mechanical Keyboard", price: 2499 },
  { name: "Gaming Headset", price: 1999 },
  { name: "Webcam", price: 1299 },
  { name: "USB-C Hub", price: 999 },
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("✅ Products seeded successfully!");
    mongoose.connection.close();
  })
  .catch(err => console.error("❌ Error seeding:", err));
