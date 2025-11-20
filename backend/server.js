const express = require('express');
const cors = require('cors');
const path = require('path');
const responseMiddleware = require('./middleware/response');
const authMiddleware = require('./middleware/auth');
const authRoutes = require('./routes/auth');
const blogRoutes = require('./routes/blog');
const { PORT } = require('./config/env');

const app = express();

app.use(cors());
app.use(express.json());
app.use(responseMiddleware);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/blog', authMiddleware, blogRoutes);

app.get('/', (req, res) => {
  res.sendResponse(true, { message: 'API đang chạy!' });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại: http://localhost:${PORT}`);
});
