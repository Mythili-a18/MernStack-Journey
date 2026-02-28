const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let celebrities = [{
        id: 1,
        name: "Rajinikanth",
        username: "superstar",
        profession: "Actor",
        followersInMillions: 12.5,
        verified: true
    },
    {
        id: 2,
        name: "Vijay",
        username: "thalapathy",
        profession: "Actor",
        followersInMillions: 18.2,
        verified: true
    }
];


// =======================
// GET - Fetch All
// =======================
app.get("/celebrities", (req, res) => {
    res.json(celebrities);
});


// =======================
// GET - Fetch Single
// =======================
app.get("/celebrities/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const celebrity = celebrities.find(c => c.id === id);

    if (!celebrity) {
        return res.status(404).json({ message: "Celebrity not found" });
    }

    res.json(celebrity);
});


// =======================
// POST - Add New
// =======================
app.post("/celebrities", (req, res) => {
    const newCelebrity = {
        id: celebrities.length + 1,
        ...req.body
    };

    celebrities.push(newCelebrity);
    res.status(201).json(newCelebrity);
});


// =======================
// PUT - Update
// =======================
app.put("/celebrities/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = celebrities.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Celebrity not found" });
    }

    celebrities[index] = {
        ...celebrities[index],
        ...req.body
    };

    res.json(celebrities[index]);
});


// =======================
// DELETE - Remove
// =======================
app.delete("/celebrities/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = celebrities.findIndex(c => c.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Celebrity not found" });
    }

    const deleted = celebrities.splice(index, 1);
    res.json({ message: "Deleted successfully", deleted });
});


// =======================
app.listen(5000, () => {
    console.log("Server running on port 5000");
});