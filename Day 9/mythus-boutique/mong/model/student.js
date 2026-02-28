const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },

    price: {
        type: Number,
        required: true,
        min: 0,
    },

    image: {
        type: String,
        required: true,
    },

    description: {
        type: String,
    },

    category: {
        type: String,
        enum: ["Saree", "Lehenga", "Kurti", "Other"],
        default: "Other",
    },

    stock: {
        type: Number,
        default: 0,
    },

    offer: {
        type: Number,
        default: 0,
        min: 0,
        max: 100,
    },
}, {
    timestamps: true, // adds createdAt & updatedAt
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;