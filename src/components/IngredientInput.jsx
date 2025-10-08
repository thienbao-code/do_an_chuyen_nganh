import React, { useState } from 'react';

export default function IngredientInput({ onSearch }) {
  const [text, setText] = useState('');

  const handleSearch = () => {
    if (!text.trim()) {
      alert('Vui lòng nhập ít nhất một nguyên liệu!');
      return;
    }
    onSearch(text.trim());
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div
      style={{
        marginBottom: 24,
        textAlign: 'center',
        backgroundColor: '#fff',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
        maxWidth: 600,
        margin: '20px auto'
      }}
    >
      <h2 style={{ color: '#712E1E', marginBottom: 12 }}>
        🔍 Tìm công thức theo nguyên liệu
      </h2>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <input
          style={{
            width: '70%',
            padding: '10px 12px',
            border: '1px solid #ccc',
            borderRadius: '8px',
            outline: 'none',
            fontSize: '15px',
          }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Nhập nguyên liệu (vd: trứng, cà chua, cơm...)"
        />
        <button
          onClick={handleSearch}
          style={{
            backgroundColor: '#712E1E',
            color: 'white',
            padding: '10px 16px',
            border: 'none',
            borderRadius: '8px',
            marginLeft: '10px',
            cursor: 'pointer',
            fontSize: '15px',
            transition: '0.2s',
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#3A1D16')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#712E1E')}
        >
          Tìm món
        </button>
      </div>
    </div>
  );
}
