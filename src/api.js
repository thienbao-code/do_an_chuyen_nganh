import axios from 'axios';

const API_BASE = 'http://localhost:4000/api';

export async function searchRecipes(ingredientsText) {
  const q = encodeURIComponent(ingredientsText);
  const resp = await axios.get(`${API_BASE}/recipes?ingredients=${q}`);
  return resp.data;
}

export async function getNutrition(payload) {
  const resp = await axios.post(`${API_BASE}/nutrition`, payload);
  return resp.data;
}
