const express = require("express");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const app = express();
app.use(express.json());

connectDB();

/* ============================
   CREATE Product
============================ */
app.post("/products", async(req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

/* ============================
   GET All Products
============================ */
app.get("/products", async(req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

/* ============================
   GET Single Product
============================ */
app.get("/products/:id", async(req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        res.status(400).json({ message: "Invalid ID" });
    }
});

/* ============================
   UPDATE Product
============================ */
app.put("/products/:id", async(req, res) => {
    try {
        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body, { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(updated);
    } catch (error) {
        res.status(400).json({ message: "Update failed" });
    }
});

/* ============================
   DELETE Product
============================ */
app.delete("/products/:id", async(req, res) => {
    try {
        const deleted = await Product.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: "Delete failed" });
    }
});

app.listen(3000, () => {
    console.log("🚀 Mythus Boutique Server Running on Port 3000");
});