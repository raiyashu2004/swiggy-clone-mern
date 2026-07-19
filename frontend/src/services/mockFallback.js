import axios from 'axios';

const mockRestaurants = [
  {
    _id: 'rest_1',
    name: 'Meghana Foods',
    cuisine: ['Biryani', 'Andhra', 'South Indian'],
    rating: 4.6,
    deliveryTime: '30-35 min',
    priceForTwo: '₹600 for two',
    location: 'Koramangala, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    badges: ['Pure Veg', 'Bestseller'],
    menuItems: [
      { _id: 'item_101', name: 'Special Chicken Biryani', price: 340, description: 'Authentic boneless chicken biryani cooked with aromatic basmati rice & secret spices.', isVeg: false, imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&auto=format&fit=crop&q=80', category: 'Recommended' },
      { _id: 'item_102', name: 'Paneer 65 Biryani', price: 290, description: 'Rich spiced paneer tossed with spicy 65 masala layered over fragrant dum rice.', isVeg: true, imageUrl: 'https://images.unsplash.com/photo-1633940409012-70678d4cd049?w=600&auto=format&fit=crop&q=80', category: 'Recommended' }
    ]
  },
  {
    _id: 'rest_2',
    name: 'Truffles Cafe',
    cuisine: ['Burgers', 'American', 'Desserts'],
    rating: 4.7,
    deliveryTime: '25-30 min',
    priceForTwo: '₹500 for two',
    location: 'Indiranagar, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80',
    badges: ['Bestseller'],
    menuItems: [
      { _id: 'item_201', name: 'All American Cheese Burger', price: 240, description: 'Juicy grilled patty topped with double cheddar cheese, lettuce, tomatoes & signature burger sauce.', isVeg: false, imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80', category: 'Burgers' },
      { _id: 'item_202', name: 'Veggie Crunch Burger', price: 195, description: 'Crispy vegetable patty with spicy mayo and fresh greens.', isVeg: true, imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop&q=80', category: 'Burgers' }
    ]
  },
  {
    _id: 'rest_3',
    name: 'Mainland China',
    cuisine: ['Chinese', 'Asian', 'Noodles'],
    rating: 4.5,
    deliveryTime: '35-40 min',
    priceForTwo: '₹900 for two',
    location: 'Church Street, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=80',
    badges: [],
    menuItems: [
      { _id: 'item_301', name: 'Chilli Garlic Hakka Noodles', price: 260, description: 'Wok-tossed noodles with burnt garlic, spring onions and spicy Sichuan chillies.', isVeg: true, imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&auto=format&fit=crop&q=80', category: 'Noodles' }
    ]
  },
  {
    _id: 'rest_4',
    name: 'Onesta Pizza',
    cuisine: ['Pizza', 'Italian', 'Pasta'],
    rating: 4.4,
    deliveryTime: '20-25 min',
    priceForTwo: '₹450 for two',
    location: 'HSR Layout, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80',
    badges: ['Pure Veg'],
    menuItems: [
      { _id: 'item_401', name: 'Margherita Margherita Pizza', price: 280, description: 'Classic Italian pizza with San Marzano tomato sauce, fresh mozzarella and basil leaves.', isVeg: true, imageUrl: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&auto=format&fit=crop&q=80', category: 'Pizzas' }
    ]
  }
];

let mockOrders = [];

export const setupAxiosFallback = () => {
  axios.interceptors.response.use(
    (response) => response,
    async (error) => {
      // If network error (backend offline on GitHub Pages or locally)
      if (!error.response || error.message === 'Network Error' || error.code === 'ERR_NETWORK') {
        const url = error.config?.url || '';
        const method = error.config?.method?.toLowerCase() || 'get';

        // Restaurants listing
        if (url.includes('/api/restaurants') && !url.includes('/categories') && method === 'get') {
          const params = new URLSearchParams(url.split('?')[1] || '');
          const search = params.get('search')?.toLowerCase();
          const cuisine = params.get('cuisine');
          const minRating = parseFloat(params.get('minRating') || '0');
          const pureVeg = params.get('pureVeg') === 'true';
          const sortBy = params.get('sortBy');

          let filtered = [...mockRestaurants];
          if (search) {
            filtered = filtered.filter(r => r.name.toLowerCase().includes(search) || r.cuisine.some(c => c.toLowerCase().includes(search)) || r.menuItems?.some(m => m.name.toLowerCase().includes(search)));
          }
          if (cuisine && cuisine !== 'All') {
            filtered = filtered.filter(r => r.cuisine.some(c => c.toLowerCase() === cuisine.toLowerCase()));
          }
          if (minRating) filtered = filtered.filter(r => r.rating >= minRating);
          if (pureVeg) filtered = filtered.filter(r => r.badges.includes('Pure Veg'));

          if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);
          else if (sortBy === 'deliveryTime') filtered.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));

          return Promise.resolve({ data: filtered, status: 200 });
        }

        // Restaurant Categories
        if (url.includes('/api/restaurants/categories') && method === 'get') {
          return Promise.resolve({ data: ['All', 'Biryani', 'Burgers', 'Pizza', 'Chinese', 'South Indian', 'Italian', 'Desserts'], status: 200 });
        }

        // Restaurant Detail
        if (url.match(/\/api\/restaurants\/[^/?]+$/) && method === 'get') {
          const id = url.split('/').pop().split('?')[0];
          const rest = mockRestaurants.find(r => r._id === id) || mockRestaurants[0];
          return Promise.resolve({ data: rest, status: 200 });
        }

        // Orders POST
        if (url.includes('/api/orders') && !url.includes('/my-orders') && !url.includes('/status') && method === 'post') {
          const body = JSON.parse(error.config.data || '{}');
          const newOrder = {
            _id: 'ORD_' + Math.floor(100000 + Math.random() * 900000),
            ...body,
            createdAt: new Date().toISOString(),
            status: 'Placed',
            statusHistory: [{ status: 'Placed', timestamp: new Date().toISOString(), note: 'Order received by restaurant & awaiting confirmation' }]
          };
          mockOrders.unshift(newOrder);
          return Promise.resolve({ data: newOrder, status: 201 });
        }

        // My Orders GET
        if (url.includes('/api/orders/my-orders') && method === 'get') {
          return Promise.resolve({ data: mockOrders, status: 200 });
        }

        // Order Detail GET
        if (url.match(/\/api\/orders\/[^/?]+$/) && method === 'get') {
          const id = url.split('/').pop().split('?')[0];
          const order = mockOrders.find(o => o._id === id) || {
            _id: id,
            restaurantName: 'Meghana Foods',
            status: 'Preparing',
            totalAmount: 420,
            items: [{ name: 'Special Chicken Biryani', quantity: 1, price: 340 }],
            statusHistory: [
              { status: 'Placed', timestamp: new Date(Date.now() - 300000).toISOString(), note: 'Order received' },
              { status: 'Preparing', timestamp: new Date().toISOString(), note: 'Kitchen started preparation' }
            ]
          };
          return Promise.resolve({ data: order, status: 200 });
        }

        // Advance Status POST
        if (url.includes('/advance-status') && method === 'post') {
          const id = url.split('/api/orders/')[1].split('/')[0];
          const order = mockOrders.find(o => o._id === id);
          if (order) {
            const sequence = ['Placed', 'Preparing', 'OutForDelivery', 'Delivered'];
            const idx = sequence.indexOf(order.status);
            if (idx !== -1 && idx < sequence.length - 1) {
              const nextStatus = sequence[idx + 1];
              order.status = nextStatus;
              order.statusHistory.push({ status: nextStatus, timestamp: new Date().toISOString(), note: `Transitioned to ${nextStatus}` });
            }
            return Promise.resolve({ data: order, status: 200 });
          }
        }

        // Auth Mock Login/Register
        if (url.includes('/api/auth/login') || url.includes('/api/auth/register')) {
          const body = JSON.parse(error.config.data || '{}');
          const mockUser = {
            _id: 'user_mock_123',
            name: body.name || 'Swiggy User',
            email: body.email || 'user@swiggy.com',
            phone: body.phone || '+91 98765 43210',
            token: 'mock_jwt_token_swiggy_demo',
            savedAddresses: [{ label: 'Home', street: '4th Block, Koramangala', city: 'Bengaluru', pincode: '560034', isDefault: true }]
          };
          return Promise.resolve({ data: mockUser, status: 200 });
        }
      }
      return Promise.reject(error);
    }
  );
};
