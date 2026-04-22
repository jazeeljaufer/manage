const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// -----------------------------------------
// GET all items
// URL: /api/items
// -----------------------------------------
router.get("/", async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Error fetching items", error: error.message });
  }
});

// -----------------------------------------
// GET one item by id
// URL: /api/items/:id
// -----------------------------------------
router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Error fetching item", error: error.message });
  }
});

// -----------------------------------------
// CREATE a new item
// URL: /api/items
// -----------------------------------------
router.post("/", async (req, res) => {
  try {
    const { name, quantity, price, category } = req.body;

    // Simple validation
    if (!name || quantity === "" || price === "" || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newItem = new Item({
      name,
      quantity: Number(quantity),
      price: Number(price),
      category,
    });

    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(500).json({ message: "Error creating item", error: error.message });
  }
});

// -----------------------------------------
// UPDATE an item
// URL: /api/items/:id
// -----------------------------------------
router.put("/:id", async (req, res) => {
  try {
    const { name, quantity, price, category } = req.body;

    const updatedItem = await Item.findByIdAndUpdate(
      req.params.id,
      {
        name,
        quantity: Number(quantity),
        price: Number(price),
        category,
      },
      { new: true, runValidators: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json(updatedItem);
  } catch (error) {
    res.status(500).json({ message: "Error updating item", error: error.message });
  }
});

// -----------------------------------------
// DELETE an item
// URL: /api/items/:id
// -----------------------------------------
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await Item.findByIdAndDelete(req.params.id);

    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting item", error: error.message });
  }
});

module.exports = router;