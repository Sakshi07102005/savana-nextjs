// Product.js
// This tells MongoDB what a product looks like

const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  price:       { type: Number, required: true },
  oldPrice:    { type: Number },
  img:         { type: String },
  imgs:        [String],
  badge:       { type: String },
  category:    { type: String, required: true },
  colors:      [String],
  colorNames:  [String],
  sizes:       [String],
  rating:      { type: Number },
  reviews:     { type: Number },
  description: { type: String },
  tags:        [String],
  inStock:     { type: Boolean, default: true },
}, {
  timestamps: true  // adds createdAt and updatedAt automatically
});

module.exports = mongoose.model('Product', ProductSchema);