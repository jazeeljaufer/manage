const mongoose = require("mongoose");

// This schema defines what one item looks like in MongoDB
const itemSchema = new mongoose.Schema(
  {
    // Item name
    name: {
      type: String,
      required: true,
      trim: true,
    },

    // Quantity of the item
    quantity: {
      type: Number,
      required: true,
      min: 0,
    },

    // Price of the item
    price: {
      type: Number,
      required: true,
      min: 0,
    },

    // Extra field added for the lab test
    category: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

// Export the model
module.exports = mongoose.model("Item", itemSchema);