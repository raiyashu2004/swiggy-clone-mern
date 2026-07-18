import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import HeroCarousel from '../components/HeroCarousel';
import CategoryPills from '../components/CategoryPills';
import RestaurantCard from '../components/RestaurantCard';
import { Filter, Star, Leaf, ArrowUpDown } from 'lucide-react';

const Home = ({ searchTerm }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [minRating, setMinRating] = useState(null);
  const [pureVeg, setPureVeg] = useState(false);
  const [sortBy, setSortBy] = useState('rating');

  const fetchRestaurants = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (selectedCategory !== 'All') params.cuisine = selectedCategory;
      if (minRating) params.minRating = minRating;
      if (pureVeg) params.pureVeg = 'true';
      if (sortBy) params.sortBy = sortBy;

      const response = await axios.get('http://localhost:5001/api/restaurants', { params });
      setRestaurants(response.data);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedCategory, minRating, pureVeg, sortBy]);

  useEffect(() => {
    fetchRestaurants();
  }, [fetchRestaurants]);

  return (
    <div className="container" style={{ paddingBottom: '64px' }}>
      {/* Promotional Offers Row */}
      <HeroCarousel />

      {/* Category Pills */}
      <CategoryPills
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Filter and Sort Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        margin: '24px 0',
        paddingBottom: '20px',
        borderBottom: '1px solid var(--border-light)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setMinRating(minRating === 4.5 ? null : 4.5)}
            style={{
              padding: '8px 16px',
              borderRadius: '24px',
              fontSize: '0.88rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: minRating === 4.5 ? 'var(--swiggy-orange)' : '#ffffff',
              border: minRating === 4.5 ? '1px solid var(--swiggy-orange)' : '1px solid var(--border-light)',
              color: minRating === 4.5 ? '#ffffff' : 'var(--text-primary)',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <Star size={15} fill={minRating === 4.5 ? '#ffffff' : 'transparent'} />
            <span>Rating 4.5+</span>
          </button>

          <button
            onClick={() => setPureVeg(!pureVeg)}
            style={{
              padding: '8px 16px',
              borderRadius: '24px',
              fontSize: '0.88rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: pureVeg ? 'var(--veg-green)' : '#ffffff',
              border: pureVeg ? '1px solid var(--veg-green)' : '1px solid var(--border-light)',
              color: pureVeg ? '#ffffff' : 'var(--text-primary)',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <Leaf size={15} />
            <span>Pure Veg</span>
          </button>

          {(selectedCategory !== 'All' || minRating || pureVeg || searchTerm) && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setMinRating(null);
                setPureVeg(false);
              }}
              style={{
                background: 'transparent',
                color: 'var(--swiggy-orange)',
                fontSize: '0.88rem',
                fontWeight: 700,
                textDecoration: 'underline'
              }}
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Sort Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ArrowUpDown size={16} color="var(--text-secondary)" />
          <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              background: '#ffffff',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-light)',
              padding: '8px 14px',
              borderRadius: '8px',
              fontFamily: 'var(--font-main)',
              fontSize: '0.88rem',
              fontWeight: 600,
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <option value="rating">Top Rated</option>
            <option value="deliveryTime">Fastest Delivery</option>
            <option value="newest">Newest First</option>
          </select>
        </div>
      </div>

      {/* Section Title */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)' }}>
          {selectedCategory === 'All' ? 'Restaurants with online food delivery in Bengaluru' : `${selectedCategory} Restaurants in Bengaluru`}
        </h2>
      </div>

      {/* Grid of Restaurants */}
      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '32px' }}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((skel) => (
            <div key={skel} style={{ height: '260px', borderRadius: '16px', background: '#f1f5f9' }} />
          ))}
        </div>
      ) : restaurants.length === 0 ? (
        <div className="swiggy-panel" style={{ textAlign: 'center', padding: '60px 24px' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>🍛</div>
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
            No restaurants matched your filters
          </h3>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto 20px auto' }}>
            We couldn't find any restaurants matching your current criteria.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setMinRating(null);
              setPureVeg(false);
            }}
            className="btn-swiggy"
          >
            Show All Restaurants
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
          gap: '32px 28px'
        }}>
          {restaurants.map((restaurant) => (
            <RestaurantCard key={restaurant._id} restaurant={restaurant} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
