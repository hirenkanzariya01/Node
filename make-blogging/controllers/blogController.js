const Blog = require("../models/Blog.js");
const mongoose = require("mongoose");
const createBlog = async (req, resp) => {
  const {title, description, content, category, author} = req.body;

  if (!title || !description || !content || !category || !author) {
    return resp.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  const blog = await Blog.create({
    title,
    description,
    content,
    category,
    author,
  });

  // blog.save();
  return resp.status(201).json({
    success: true,
    message: "Blog created successfully",
    data: blog,
  });
};

const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find();

    return res.status(200).json({
      success: true,
      totalBlogs: blogs.length,
      data: blogs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getSingleBlog = async (req, res) => {
  try {
    const {id} = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Blog ID",
      });
    }

    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: blog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateBlog = async (req, res) => {
  const {id} = req.params;

  const {title, description, content, category, status} = req.body;

  const updatedBlog = await Blog.findByIdAndUpdate(
    id,
    {title, description, content, category, status},
    {
      new: true,
      runValidators: true,
    },
  );
  return res.status(200).json({
    success: true,
    message: "Blog updated successfully",
    data: updatedBlog,
  });
};

const deleteBlog = async (req, res) => {
  try {
    const {id} = req.params;
    const deletedBlog = await Blog.findByIdAndDelete(id);

    if (!deletedBlog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
      data: deletedBlog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const searchBlogs = async (req, res) => {
  try {
    const {keyword} = req.query;
    if (!keyword || !keyword.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search keyword is required",
      });
    }
    const blogs = await Blog.find({
      title: {
        $regex: keyword,
        $options: "i",
      },
    });

    return res.status(200).json({
      success: true,
      totalBlogs: blogs.length,
      data: blogs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const filterBlogs = async (req, resp) => {
  try {
    const {category, status} = req.query;
    const filter = {};

    if (category) {
      filter.category = category;
    }
    if (status) {
      filter.status = status;
    }

    const blogs = await Blog.find(filter);

    return resp.status(200).json({
      success: true,
      totalBlogs: blogs.length,
      data: blogs,
    });
  } catch (error) {
    return resp.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  getSingleBlog,
  updateBlog,
  deleteBlog,
  searchBlogs,
  filterBlogs
};
