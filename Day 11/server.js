const express = require('express');
const port = process.env.PORT || 8080;

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

const products = [{
        id: 1,
        name: "Elegant Silk Saree",
        price: 2999,
        offer: 20,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=60",
        desc: "Luxurious silk saree with intricate zari work.",
    },
    {
        id: 2,
        name: "Designer Lehenga",
        price: 5999,
        offer: 25,
        image: "https://images.unsplash.com/photo-1543168256-4188115769f8?auto=format&fit=crop&w=800&q=60",
        desc: "Handcrafted lehenga with rich embroidery.",
    },
    {
        id: 3,
        name: "Casual Kurti",
        price: 1499,
        offer: 10,
        image: "https://images.unsplash.com/photo-1520975922071-c7b0c4f1b8d5?auto=format&fit=crop&w=800&q=60",
        desc: "Comfortable everyday kurti with elegant prints.",
    },
];

// Get all users
app.get('/get/users', (req, res) => {
    res.json(users);
});

// Add a new user
app.post('/users', (req, res) => {
    const newUser = req.body;

    if (!newUser || !newUser.id || !newUser.name) {
        return res.status(400).json({ error: 'User must have id and name' });
    }

    users.push(newUser);
    res.status(201).json(newUser);
});

// Root route
app.get('/', (req, res) => {
    res.send('Hello, World!');
});

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});