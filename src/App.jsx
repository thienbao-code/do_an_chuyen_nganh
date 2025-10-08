import React, { useState } from 'react';
import IngredientInput from './components/IngredientInput';
import RecipeList from './components/RecipeList';
import { searchRecipes, getNutrition } from './api';
import './App.css';

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (ingredientsText) => {
    setLoading(true);
    try {
      const rs = await searchRecipes(ingredientsText);
      setRecipes(rs);
    } catch (e) {
      console.error(e);
      alert('Lỗi khi tìm món');
    } finally {
      setLoading(false);
    }
  };

  const handleNutrition = async (ingredientsList) => {
    try {
      const nutrit = await getNutrition({ ingredients: ingredientsList });
      return nutrit;
    } catch (e) {
      console.error(e);
      alert('Lỗi khi lấy dinh dưỡng');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>🍳 BHQ Website — Tìm món theo nguyên liệu</h1>
      <IngredientInput onSearch={handleSearch} />
      {loading ? <p>Đang tìm...</p> : <RecipeList recipes={recipes} onGetNutrition={handleNutrition} />}
    </div>
  );
}
