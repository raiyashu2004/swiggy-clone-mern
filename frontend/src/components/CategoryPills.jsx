import React from 'react';

const categories = [
  { name: 'All', icon: '🍽️', desc: 'All Restaurants' },
  { name: 'Biryani', icon: '🍛', desc: 'Fragrant & Spiced' },
  { name: 'Pizza', icon: '🍕', desc: 'Cheesy & Crispy' },
  { name: 'Burgers', icon: '🍔', desc: 'Juicy Gourmet' },
  { name: 'Chinese', icon: '🥢', desc: 'Noodles & Momos' },
  { name: 'South Indian', icon: '🫓', desc: 'Dosa & Idli Vada' },
  { name: 'Desserts', icon: '🍨', desc: 'Ice Creams & Sweets' },
  { name: 'Kebabs', icon: '🍢', desc: 'Tandoori Grills' },
  { name: 'Mexican', icon: '🌮', desc: 'Burritos & Nachos' }
];

const CategoryPills = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div style={{ marginBottom: '36px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', marginBottom: '18px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          What's on your mind?
        </h2>
      </div>

      <div style={{
        display: 'flex',
        gap: '20px',
        overflowX: 'auto',
        paddingBottom: '8px',
        scrollbarWidth: 'none'
      }}>
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => onSelectCategory(cat.name)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                padding: '16px 14px',
                minWidth: '105px',
                borderRadius: '60px',
                background: isSelected ? 'var(--swiggy-orange)' : '#ffffff',
                border: isSelected ? 'none' : '1px solid var(--border-light)',
                color: isSelected ? '#ffffff' : 'var(--text-primary)',
                boxShadow: isSelected ? '0 6px 16px rgba(252, 128, 25, 0.3)' : 'var(--shadow-sm)',
                transition: 'all 0.2s ease'
              }}
            >
              <span style={{ fontSize: '2.2rem', lineHeight: 1 }}>{cat.icon}</span>
              <span style={{ fontSize: '0.9rem', fontWeight: isSelected ? 700 : 600 }}>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryPills;
