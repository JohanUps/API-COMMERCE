const mongoose = require("mongoose");

//Item utilisable uniquement dans orderShema
const item = new mongoose.Schema({
    product:{
        type: mongoose.Types.ObjectId,
        ref:"Product",
        required: true,
    },
    quantity:{
        type: Number,
        required: true,
        min: 0,
    },
    unitPrice: {
        type: Number,
        required:true,
        min: 0,
    },
});

const orderShema = new mongoose.Schema({
  user: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: true,
  },
  items: {
    type: [item],
    required: true,
  },
  total: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending','paid','shipped','cancelled',],
    default: 'pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Order",orderShema);