const express = require("express");
const Blog = require("../models/Blog");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Create Blog (Admin)
router.post("/", auth, async (req, res) => {
  const blog = await Blog.create(req.body);
  res.json(blog);
});

// Get Blogs (User)
router.get("/", async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
});

// Like Blog
router.post("/like/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  blog.likes++;
  await blog.save();
  res.json(blog);
});

// Comment Blog
router.post("/comment/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  blog.comments.push({ text: req.body.text });
  await blog.save();
  res.json(blog);
});

module.exports = router; // ✅ NOTHING AFTER THIS
