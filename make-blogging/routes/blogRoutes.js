const express = require("express");
const router = express.Router()
const {createBlog, getAllBlogs, getSingleBlog,updateBlog, deleteBlog, searchBlogs, filterBlogs} = require('../controllers/blogController.js')

router.get("/search", searchBlogs);
router.get("/filter", filterBlogs);
router.post('/create', createBlog);
router.get('/', getAllBlogs);
router.get("/:id", getSingleBlog);
router.put("/:id", updateBlog);
router.delete("/:id", deleteBlog);

module.exports = router;