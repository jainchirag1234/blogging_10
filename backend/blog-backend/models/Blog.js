const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    mediaUrl: String,
    likes: { type: Number, default: 0 },
    comments: [{ text: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", blogSchema);
