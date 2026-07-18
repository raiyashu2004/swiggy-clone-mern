const Restaurant = require('../models/Restaurant');

const sampleRestaurants = [
  {
    name: 'Meghana Foods Biryani & Kebabs',
    cuisine: ['Biryani', 'Andhra', 'North Indian', 'Kebabs'],
    rating: 4.6,
    ratingCount: '10K+ ratings',
    deliveryTime: '25-30 mins',
    priceRange: '₹500 for two',
    location: 'Koramangala 5th Block, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=1200&auto=format&fit=crop&q=80',
    discountBanner: '₹125 OFF ABOVE ₹349 | CODE: SWIGGYIT',
    badges: ['Gourmet', 'Best Seller', 'Fast Delivery'],
    menuItems: [
      {
        name: 'Meghana Special Chicken Biryani',
        price: 360,
        description: 'Authentic boneless Andhra chicken biryani cooked with fragrant basmati rice and secret spicy masala.',
        category: 'Recommended',
        isVeg: false,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=80',
        rating: 4.8
      },
      {
        name: 'Paneer 65 Biryani',
        price: 320,
        description: 'Succulent cubes of marinated paneer layered over aromatic spiced biryani rice served with raita.',
        category: 'Recommended',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1633948356391-764952411516?w=500&auto=format&fit=crop&q=80',
        rating: 4.6
      },
      {
        name: 'Hyderabadi Mutton Dum Biryani',
        price: 420,
        description: 'Tender baby goat meat marinated overnight in spices and slow cooked in sealed handi with basmati rice.',
        category: 'Biryani',
        isVeg: false,
        isBestSeller: false,
        imageUrl: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=500&auto=format&fit=crop&q=80',
        rating: 4.7
      },
      {
        name: 'Chicken 65 Dry',
        price: 280,
        description: 'Deep fried spicy chicken chunks tempered with curry leaves and green chillies.',
        category: 'Starters',
        isVeg: false,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=500&auto=format&fit=crop&q=80',
        rating: 4.5
      },
      {
        name: 'Guntur Chicken Tikka',
        price: 310,
        description: 'Smoky tandoori chicken skewers marinated with fiery Guntur red chili paste.',
        category: 'Starters',
        isVeg: false,
        isBestSeller: false,
        imageUrl: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=500&auto=format&fit=crop&q=80',
        rating: 4.4
      },
      {
        name: 'Double Ka Meetha',
        price: 140,
        description: 'Classic rich bread pudding dessert soaked in saffron milk and garnished with dry fruits.',
        category: 'Desserts',
        isVeg: true,
        isBestSeller: false,
        imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=80',
        rating: 4.5
      }
    ]
  },
  {
    name: "La Pino'z Gourmet Pizza",
    cuisine: ['Pizza', 'Italian', 'Fast Food', 'Beverages'],
    rating: 4.4,
    ratingCount: '5K+ ratings',
    deliveryTime: '20-25 mins',
    priceRange: '₹400 for two',
    location: 'Indiranagar 100ft Road, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&auto=format&fit=crop&q=80',
    discountBanner: 'FLAT 50% OFF UPTO ₹150 | CODE: SWIGGYIT',
    badges: ['Fast Delivery', 'Gourmet'],
    menuItems: [
      {
        name: 'Cheesy 7 Heaven Pizza (Large)',
        price: 549,
        description: 'A luxurious combination of 7 distinct exotic cheeses including mozzarella, cheddar, gouda, and parmesan.',
        category: 'Recommended',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=80',
        rating: 4.7
      },
      {
        name: 'Peri Peri Chicken Feast Pizza',
        price: 499,
        description: 'Loaded with spicy peri-peri chicken chunks, golden corn, red onions, and capsicum.',
        category: 'Recommended',
        isVeg: false,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&auto=format&fit=crop&q=80',
        rating: 4.6
      },
      {
        name: 'Farmhouse Margherita Supreme',
        price: 380,
        description: 'Classic San Marzano tomato sauce, fresh buffalo mozzarella, and basil leaves drizzled with extra virgin olive oil.',
        category: 'Pizzas',
        isVeg: true,
        isBestSeller: false,
        imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=80',
        rating: 4.5
      },
      {
        name: 'Garlic Breadsticks with Cheesy Dip',
        price: 169,
        description: 'Freshly baked soft breadsticks brushed with garlic butter and herbs served with jalapeno cheese sauce.',
        category: 'Sides',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1619531040576-f81d1134a413?w=500&auto=format&fit=crop&q=80',
        rating: 4.6
      },
      {
        name: 'Choco Lava Cake Supreme',
        price: 129,
        description: 'Warm chocolate sponge cake filled with molten Belgian dark chocolate fudge center.',
        category: 'Desserts',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=80',
        rating: 4.8
      }
    ]
  },
  {
    name: 'Truffles Gourmet Burgers & Shakes',
    cuisine: ['Burgers', 'American', 'Continental', 'Desserts'],
    rating: 4.7,
    ratingCount: '15K+ ratings',
    deliveryTime: '25-30 mins',
    priceRange: '₹450 for two',
    location: 'St. Marks Road, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&auto=format&fit=crop&q=80',
    discountBanner: '₹100 OFF ON ALL ORDERS | NO MIN VALUE',
    badges: ['Gourmet', 'Best Seller'],
    menuItems: [
      {
        name: 'The All American Cheese Burger',
        price: 290,
        description: 'Handmade juicy chicken/lamb patty grilled to perfection topped with double cheddar slice, caramelized onions, and secret mayo.',
        category: 'Recommended',
        isVeg: false,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=80',
        rating: 4.8
      },
      {
        name: 'Crispy Veggie Crunch Burger',
        price: 240,
        description: 'Golden fried potato and vegetable patty layered with lettuce, jalapenos, and chipotle dressing in a toasted brioche bun.',
        category: 'Recommended',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=80',
        rating: 4.5
      },
      {
        name: 'Loaded Peri Peri Fries',
        price: 190,
        description: 'Crispy French fries tossed in spicy peri peri seasoning topped with molten cheese dip and scallions.',
        category: 'Sides',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=500&auto=format&fit=crop&q=80',
        rating: 4.7
      },
      {
        name: 'Ferrero Rocher Hazelnut Shake',
        price: 220,
        description: 'Thick creamy milkshake blended with whole Ferrero Rocher chocolates, hazelnut syrup, and whipped cream.',
        category: 'Shakes',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80',
        rating: 4.9
      }
    ]
  },
  {
    name: 'Mainland China Authentic Pan-Asian',
    cuisine: ['Chinese', 'Asian', 'Thai', 'Momos'],
    rating: 4.5,
    ratingCount: '3K+ ratings',
    deliveryTime: '30-35 mins',
    priceRange: '₹700 for two',
    location: 'Church Street, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&auto=format&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=1200&auto=format&fit=crop&q=80',
    discountBanner: '20% OFF ON CARDS | UPTO ₹200',
    badges: ['Gourmet'],
    menuItems: [
      {
        name: 'Chili Garlic Chicken Noodles',
        price: 310,
        description: 'Wok tossed egg noodles with shredded chicken, bell peppers, garlic cloves, and dark soy sauce.',
        category: 'Recommended',
        isVeg: false,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=80',
        rating: 4.6
      },
      {
        name: 'Steamed Chicken Schezwan Momos (8 Pcs)',
        price: 240,
        description: 'Delicate handmade dumplings stuffed with minced spiced chicken served with fiery red pepper chutney.',
        category: 'Recommended',
        isVeg: false,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=500&auto=format&fit=crop&q=80',
        rating: 4.7
      },
      {
        name: 'Crispy Veg Spring Rolls',
        price: 210,
        description: 'Golden fried rolls filled with crunchy glass noodles, carrots, and cabbage served with sweet chili dip.',
        category: 'Starters',
        isVeg: true,
        isBestSeller: false,
        imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80',
        rating: 4.4
      },
      {
        name: 'Exotic Veg Manchurian Gravy',
        price: 280,
        description: 'Deep fried vegetable balls simmered in rich spicy ginger-garlic soy gravy.',
        category: 'Main Course',
        isVeg: true,
        isBestSeller: false,
        imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500&auto=format&fit=crop&q=80',
        rating: 4.5
      }
    ]
  },
  {
    name: 'A2B - Adyar Ananda Bhavan',
    cuisine: ['South Indian', 'Pure Veg', 'Breakfast', 'Sweets'],
    rating: 4.6,
    ratingCount: '8K+ ratings',
    deliveryTime: '15-20 mins',
    priceRange: '₹250 for two',
    location: 'HSR Layout Sector 2, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800&auto=format&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?w=1200&auto=format&fit=crop&q=80',
    discountBanner: 'FREE DELIVERY | ON ORDERS ABOVE ₹199',
    badges: ['Pure Veg', 'Fast Delivery'],
    menuItems: [
      {
        name: 'Ghee Roasted Masala Dosa',
        price: 180,
        description: 'Crispy golden rice crepe roasted with pure cow ghee stuffed with spiced potato masala served with 3 chutneys & sambar.',
        category: 'Recommended',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=80',
        rating: 4.8
      },
      {
        name: 'Soft Idli Vada Combo (2 Idli + 1 Vada)',
        price: 130,
        description: 'Steamed fluffy rice cakes paired with crispy medu vada soaked in aromatic hot vegetable sambar.',
        category: 'Recommended',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=80',
        rating: 4.7
      },
      {
        name: 'Mini Sambar Button Idli (14 Pcs)',
        price: 150,
        description: 'Bite-sized button idlis submerged in piping hot ghee sambar topped with fresh coriander.',
        category: 'South Indian',
        isVeg: true,
        isBestSeller: false,
        imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500&auto=format&fit=crop&q=80',
        rating: 4.6
      },
      {
        name: 'Authentic Filter Coffee',
        price: 60,
        description: 'Traditional South Indian decoction coffee brewed with rich milk and frothed to perfection.',
        category: 'Beverages',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=80',
        rating: 4.9
      }
    ]
  },
  {
    name: 'Corner House Artisanal Ice Creams',
    cuisine: ['Desserts', 'Ice Cream', 'Shakes', 'Sweets'],
    rating: 4.8,
    ratingCount: '12K+ ratings',
    deliveryTime: '20-25 mins',
    priceRange: '₹300 for two',
    location: 'Residency Road, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&auto=format&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=1200&auto=format&fit=crop&q=80',
    discountBanner: 'BUY 1 GET 1 ON SUNDAES | CODE: SWIGGYIT',
    badges: ['Pure Veg', 'Best Seller', 'Gourmet'],
    menuItems: [
      {
        name: 'Death By Chocolate (DBC) Sundae',
        price: 270,
        description: 'The legendary combination of rich chocolate cake, vanilla bean ice cream, hot chocolate fudge sauce, peanuts, and cherries.',
        category: 'Recommended',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&auto=format&fit=crop&q=80',
        rating: 4.9
      },
      {
        name: 'Hot Chocolate Fudge with Roasted Almonds',
        price: 210,
        description: 'Two scoops of vanilla ice cream generously smothered with signature hot chocolate fudge and toasted almonds.',
        category: 'Recommended',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=80',
        rating: 4.8
      },
      {
        name: 'Almond Fudge Brownie Slice',
        price: 150,
        description: 'Decadent baked chocolate brownie studded with crunchy walnut and almond bits.',
        category: 'Desserts',
        isVeg: true,
        isBestSeller: false,
        imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=80',
        rating: 4.7
      }
    ]
  },
  {
    name: 'California Burrito Authentic Mexican',
    cuisine: ['Mexican', 'Rolls', 'Healthy', 'Salads'],
    rating: 4.5,
    ratingCount: '6K+ ratings',
    deliveryTime: '25-30 mins',
    priceRange: '₹450 for two',
    location: 'Marathahalli Outer Ring Road, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&auto=format&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&auto=format&fit=crop&q=80',
    discountBanner: '₹120 OFF ABOVE ₹399 | CODE: SWIGGYIT',
    badges: ['Fast Delivery'],
    menuItems: [
      {
        name: 'Crispy Chicken Chipotle Rice Bowl',
        price: 299,
        description: 'Coriander lime rice topped with grilled chipotle chicken, black beans, fresh pico de gallo, sour cream, and guacamole.',
        category: 'Recommended',
        isVeg: false,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80',
        rating: 4.7
      },
      {
        name: 'Paneer Tikka Mexican Burrito Wrap',
        price: 269,
        description: 'Warm tortilla wrapped with spiced paneer, cilantro rice, corn salsa, and molten monterey jack cheese.',
        category: 'Recommended',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500&auto=format&fit=crop&q=80',
        rating: 4.6
      },
      {
        name: 'Loaded Nachos with Salsa & Queso',
        price: 210,
        description: 'Crispy corn tortilla chips topped with warm cheese queso, jalapeno slices, and zesty tomato salsa.',
        category: 'Sides',
        isVeg: true,
        isBestSeller: false,
        imageUrl: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&auto=format&fit=crop&q=80',
        rating: 4.5
      }
    ]
  },
  {
    name: 'Empire Restaurant - Late Night Feast',
    cuisine: ['North Indian', 'Kebabs', 'Biryani', 'Grill'],
    rating: 4.3,
    ratingCount: '20K+ ratings',
    deliveryTime: '30-35 mins',
    priceRange: '₹550 for two',
    location: 'Church Street, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&auto=format&fit=crop&q=80',
    discountBanner: 'FLAT ₹100 OFF ON ₹399',
    badges: ['Best Seller'],
    menuItems: [
      {
        name: 'Empire Butter Chicken Masala',
        price: 340,
        description: 'Tender roasted tandoori chicken pieces simmered in rich creamy tomato and cashew butter gravy.',
        category: 'Recommended',
        isVeg: false,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=80',
        rating: 4.7
      },
      {
        name: 'Butter Garlic Naan (2 Pcs)',
        price: 90,
        description: 'Fluffy tandoor-baked leavened flatbread brushed with pure butter and minced garlic.',
        category: 'Breads',
        isVeg: true,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop&q=80',
        rating: 4.8
      },
      {
        name: 'Charcoal Grilled Chicken Kabab (Half)',
        price: 260,
        description: 'Signature juicy bone-in chicken pieces marinated in traditional Empire spices and roasted over glowing charcoal.',
        category: 'Starters',
        isVeg: false,
        isBestSeller: true,
        imageUrl: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=500&auto=format&fit=crop&q=80',
        rating: 4.6
      }
    ]
  }
];

const seedDatabase = async () => {
  try {
    await Restaurant.deleteMany({});
    console.log('🧹 Cleared existing restaurants...');
    const inserted = await Restaurant.insertMany(sampleRestaurants);
    console.log(`✨ Successfully seeded ${inserted.length} gourmet Swiggy restaurants!`);
  } catch (error) {
    console.error(`❌ Seeding error: ${error.message}`);
  }
};

module.exports = seedDatabase;

if (require.main === module) {
  const mongoose = require('mongoose');
  const dotenv = require('dotenv');
  dotenv.config();
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/swiggy')
    .then(async () => {
      await seedDatabase();
      process.exit(0);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
