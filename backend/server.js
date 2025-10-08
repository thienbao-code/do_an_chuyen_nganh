require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const SPOON_KEY = process.env.SPOONACULAR_API_KEY;

// Kiểm tra key
if (!SPOON_KEY) {
  console.error('❌ SPOONACULAR_API_KEY chưa được cấu hình trong .env');
  process.exit(1);
}

console.log('🔑 SPOON_KEY =', SPOON_KEY);

// 🔍 API tìm món ăn theo nguyên liệu
app.get('/api/recipes', async (req, res) => {
  try {
    const ingredients = req.query.ingredients;
    if (!ingredients) return res.status(400).json({ error: 'Thiếu tham số ingredients' });

    const url = `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${encodeURIComponent(
      ingredients
    )}&number=10&apiKey=${SPOON_KEY}`;

    const response = await axios.get(url);
    res.json(response.data);
  } catch (err) {
    console.error('❌ Lỗi khi lấy danh sách món ăn:', err?.response?.data || err.message);
    res.status(500).json({
      error: 'Lỗi khi lấy danh sách món ăn từ Spoonacular',
      detail: err?.response?.data || err.message,
    });
  }
});

// 🍽️ API lấy thông tin dinh dưỡng cho 1 món ăn cụ thể
app.get('/api/nutrition/:id', async (req, res) => {
  try {
    const recipeId = req.params.id;
    if (!recipeId) return res.status(400).json({ error: 'Thiếu recipe ID' });

    const url = `https://api.spoonacular.com/recipes/${recipeId}/nutritionWidget.json?apiKey=${SPOON_KEY}`;

    const response = await axios.get(url);
    // JSON trả về trực tiếp: calories, carbs, fat, protein
    res.json(response.data);
  } catch (err) {
    console.error('❌ Lỗi khi lấy dinh dưỡng món ăn:', err?.response?.data || err.message);
    res.status(500).json({
      error: 'Lỗi khi lấy thông tin dinh dưỡng từ Spoonacular',
      detail: err?.response?.data || err.message,
    });
  }
});

app.listen(PORT, () => console.log(`✅ Server đang chạy ở cổng ${PORT}`));
