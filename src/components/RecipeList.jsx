import React, { useState, useRef } from 'react';

export default function RecipeList({ recipes = [] }) {
  const [nutritionData, setNutritionData] = useState({});
  const [loadingId, setLoadingId] = useState(null);

  // refs cho từng món
  const nutritionRefs = useRef({});

  const getNutrition = async (recipeId) => {
    const res = await fetch(`http://localhost:4000/api/nutrition/${recipeId}`);
    if (!res.ok) throw new Error('Không thể lấy dữ liệu dinh dưỡng');
    return await res.json();
  };

  const handleShowNutrition = async (recipe) => {
    try {
      setLoadingId(recipe.id);

      const data = await getNutrition(recipe.id);
      setNutritionData((prev) => ({ ...prev, [recipe.id]: data }));

      
    } catch (err) {
      console.error('Lỗi khi lấy dữ liệu dinh dưỡng:', err);
      setNutritionData((prev) => ({
        ...prev,
        [recipe.id]: { error: 'Không thể lấy thông tin dinh dưỡng, vui lòng thử lại.' },
      }));
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div style={{ padding: '10px 20px' }}>
      {recipes.map((r) => {
        const nutrition = nutritionData[r.id];
        const isLoading = loadingId === r.id;

        return (
          <div
            key={r.id}
            style={{
              border: '1px solid #ddd',
              padding: 16,
              marginBottom: 12,
              borderRadius: 8,
              backgroundColor: '#fff',
              boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
            }}
          >
            <h3 style={{ color: '#712E1E', marginBottom: 8 }}>{r.title}</h3>
            {r.image && (
              <img
                src={r.image}
                alt={r.title}
                style={{ width: 150, borderRadius: 6, marginBottom: 10 }}
              />
            )}

            {r.usedIngredients && (
              <p>
                <strong>Nguyên liệu có sẵn:</strong>{' '}
                {r.usedIngredients.map((i) => i.name).join(', ')}
              </p>
            )}
            {r.missedIngredients && r.missedIngredients.length > 0 && (
              <p>
                <strong>Nguyên liệu còn thiếu:</strong>{' '}
                {r.missedIngredients.map((i) => i.name).join(', ')}
              </p>
            )}

            <button
              onClick={() => handleShowNutrition(r)}
              disabled={isLoading}
              style={{
                backgroundColor: '#712E1E',
                color: '#fff',
                padding: '8px 14px',
                border: 'none',
                borderRadius: 6,
                cursor: 'pointer',
                marginTop: 10,
              }}
            >
              {isLoading ? 'Đang phân tích...' : 'Xem dinh dưỡng'}
            </button>

            {nutrition && (
              <div
                ref={(el) => (nutritionRefs.current[r.id] = el)}
                style={{
                  marginTop: 20,
                  backgroundColor: '#fafafa',
                  padding: 16,
                  borderRadius: 8,
                  border: '1px solid #ddd',
                }}
              >
                {nutrition.error ? (
                  <p style={{ color: 'red' }}>{nutrition.error}</p>
                ) : (
                  <>
                    <h4 style={{ color: '#712E1E' }}>📊 Thông tin dinh dưỡng</h4>
                    <p><strong>Calories:</strong> {nutrition.calories}</p>
                    <p><strong>Protein:</strong> {nutrition.protein} g</p>
                    <p><strong>Fat:</strong> {nutrition.fat} g</p>
                    <p><strong>Carbohydrates:</strong> {nutrition.carbs} g</p>
                  </>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
