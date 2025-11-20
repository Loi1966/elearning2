// controllers/blogController.js
const { blogs, nextBlogId } = require('../data/db');

const create = (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.sendResponse(false, null, 'Title and content required', 400);
  }
  const newBlog = {
    id: nextBlogId++,
    title,
    content,
    image: null,
    createdAt: new Date(),
    author: req.user.username,
  };
  blogs.push(newBlog);
  res.sendResponse(true, newBlog, 'Blog created', 201);
};

const update = (req, res) => {
  const id = parseInt(req.params.id);
  const blog = blogs.find(b => b.id === id && b.author === req.user.username);
  if (!blog) return res.sendResponse(false, null, 'Blog not found', 404);

  const { title, content } = req.body;
  if (title) blog.title = title;
  if (content) blog.content = content;
  res.sendResponse(true, blog, 'Blog updated');
};

const getOne = (req, res) => {
  const id = parseInt(req.params.id);
  const blog = blogs.find(b => b.id === id);
  if (!blog) return res.sendResponse(false, null, 'Blog not found', 404);
  res.sendResponse(true, blog);
};

const getAll = (req, res) => {
  let result = [...blogs];

  // Search
  const search = req.query.search?.toLowerCase();
  if (search) {
    result = result.filter(b =>
      b.title.toLowerCase().includes(search) ||
      b.content.toLowerCase().includes(search)
    );
  }

  // Sort
  const sort = req.query.sort;
  if (sort) {
    const [field, order] = sort.split(':');
    result.sort((a, b) => {
      let A = a[field], B = b[field];
      if (field === 'createdAt') { A = new Date(A); B = new Date(B); }
      return order === 'asc' ? (A > B ? 1 : -1) : (A < B ? 1 : -1);
    });
  }

  res.sendResponse(true, result);
};

const remove = (req, res) => {
  const id = parseInt(req.params.id);
  const index = blogs.findIndex(b => b.id === id && b.author === req.user.username);
  if (index === -1) return res.sendResponse(false, null, 'Blog not found', 404);
  blogs.splice(index, 1);
  res.sendResponse(true, null, 'Blog deleted');
};

const uploadImage = (req, res) => {
  const id = parseInt(req.params.id);
  const blog = blogs.find(b => b.id === id && b.author === req.user.username);
  if (!blog) return res.sendResponse(false, null, 'Blog not found', 404);
  if (!req.file) return res.sendResponse(false, null, 'No file', 400);

  blog.image = `/uploads/${req.file.filename}`;
  res.sendResponse(true, { imageUrl: blog.image }, 'Image uploaded');
};

module.exports = { create, update, getOne, getAll, remove, uploadImage };