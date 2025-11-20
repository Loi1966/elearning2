// routes/blog.js
const express = require('express');
const router = express.Router();
const upload = require('../utils/upload');
const {
  create, update, getOne, getAll, remove, uploadImage
} = require('../controllers/blogController');

router.post('/', create);
router.put('/:id', update);
router.get('/:id', getOne);
router.get('/', getAll);
router.delete('/:id', remove);
router.post('/:id/upload', upload.single('image'), uploadImage);

module.exports = router;