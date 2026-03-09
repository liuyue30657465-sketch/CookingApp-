const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: '服务器正常运行' });
});

app.get('/api/recipes', (req, res) => {
  res.json({ 
    success: true, 
    total: 0, 
    page: 1, 
    limit: 10, 
    recipes: [] 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
});

module.exports = app;
