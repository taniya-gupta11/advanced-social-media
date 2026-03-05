const Post = require("../../models/Post");

// Create Post
exports.createPost = async (req, res) => {
  try {
    const newPost = new Post({
      user: req.user._id,
      text: req.body.text,
    });

    const post = await newPost.save();

    res.status(201).json(post);
  } catch (error) {
    res.status(500).json(error.message);
  }
};

// Get All Posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json(error.message);
  }
};