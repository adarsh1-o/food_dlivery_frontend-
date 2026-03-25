import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import FoodCard from '../components/FoodCard';
import { useCart } from '../context/CartContext';

// Sample menu data for each restaurant
const RESTAURANT_MENUS = {
  1: {
    name: "Pizza Palace",
    cuisine: "Italian, Fast Food",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop",
    items: [
      { id: 101, name: "Margherita Pizza", description: "Fresh mozzarella, basil, tomato sauce", price: 250, image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop" },
      { id: 102, name: "Pepperoni Pizza", description: "Spicy pepperoni with cheese", price: 290, image: "https://images.unsplash.com/photo-1628840042765-356cda07f769?w=400&h=300&fit=crop" },
      { id: 103, name: "Veggie Pizza", description: "Loaded with fresh vegetables", price: 220, image: "https://images.unsplash.com/photo-1571407-5ce2cdc0a4e3?w=400&h=300&fit=crop" },
      { id: 104, name: "Garlic Bread", description: "Crispy bread with garlic butter", price: 100, image: "https://images.unsplash.com/photo-1528005249966-6df7ee46b3e7?w=400&h=300&fit=crop" },
    ]
  },
  2: {
    name: "Burger Haven",
    cuisine: "American, Burgers",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    items: [
      { id: 201, name: "Classic Burger", description: "Beef patty with lettuce and tomato", price: 180, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" },
      { id: 202, name: "Double Cheese Burger", description: "Two patties with double cheese", price: 240, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop" },
      { id: 203, name: "Spicy Burger", description: "Hot and spicy beef burger", price: 200, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop" },
      { id: 204, name: "Fries", description: "Golden crispy fries", price: 80, image: "https://images.unsplash.com/photo-1579871494635-c526f5d6f39b?w=400&h=300&fit=crop" },
    ]
  },
  3: {
    name: "Biryani House",
    cuisine: "Indian, Rice",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a104?w=400&h=300&fit=crop",
    items: [
      { id: 301, name: "Chicken Biryani", description: "Fragrant rice with tender chicken", price: 250, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a104?w=400&h=300&fit=crop" },
      { id: 302, name: "Mutton Biryani", description: "Tender mutton with aromatic spices", price: 320, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop" },
      { id: 303, name: "Vegetable Biryani", description: "Mixed vegetables with rice", price: 200, image: "https://images.unsplash.com/photo-1585246341508-7b964e7b04b9?w=400&h=300&fit=crop" },
      { id: 304, name: "Raita", description: "Yogurt with cucumber and spices", price: 60, image: "https://images.unsplash.com/photo-1585238341710-4dd0a06a3843?w=400&h=300&fit=crop" },
    ]
  },
  4: {
    name: "Paneer Express",
    cuisine: "Indian Vegetarian",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1599599810694-f3f0b9e9d8f5?w=400&h=300&fit=crop",
    items: [
      { id: 401, name: "Paneer Tikka", description: "Marinated paneer cubes grilled", price: 220, image: "https://images.unsplash.com/photo-1599599810694-f3f0b9e9d8f5?w=400&h=300&fit=crop" },
      { id: 402, name: "Paneer Butter Masala", description: "Creamy tomato-based curry", price: 280, image: "https://images.unsplash.com/photo-1585246341508-7b964e7b04b9?w=400&h=300&fit=crop" },
      { id: 403, name: "Shahi Paneer", description: "Rich cream-based paneer curry", price: 300, image: "https://images.unsplash.com/photo-1504674900949-f2b2ba299c9d?w=400&h=300&fit=crop" },
      { id: 404, name: "Naan", description: "Soft Indian bread", price: 50, image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop" },
    ]
  },
  5: {
    name: "Haleem Hub",
    cuisine: "Hyderabadi, Biryani",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    items: [
      { id: 501, name: "Chicken Haleem", description: "Slow-cooked meat with lentils", price: 280, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop" },
      { id: 502, name: "Mutton Haleem", description: "Tender mutton haleem", price: 320, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop" },
      { id: 503, name: "Hyderabadi Biryani", description: "Famous hyderabadi style biryani", price: 300, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop" },
      { id: 504, name: "Shorba", description: "Spiced meat broth", price: 100, image: "https://images.unsplash.com/photo-1585246341508-7b964e7b04b9?w=400&h=300&fit=crop" },
    ]
  },
  6: {
    name: "Samosa Station",
    cuisine: "Indian Snacks",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop",
    items: [
      { id: 601, name: "Samosa (4pcs)", description: "Crispy potato samosas", price: 60, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop" },
      { id: 602, name: "Aloo Tikki", description: "Spiced potato patties", price: 80, image: "https://images.unsplash.com/photo-1585246341508-7b964e7b04b9?w=400&h=300&fit=crop" },
      { id: 603, name: "Bhel Puri", description: "Puffed rice snack mix", price: 70, image: "https://images.unsplash.com/photo-1599599810694-f3f0b9e9d8f5?w=400&h=300&fit=crop" },
      { id: 604, name: "Chaat", description: "Mixed street food platter", price: 120, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop" },
    ]
  },
  7: {
    name: "Tandoor Kings",
    cuisine: "Indian Non-Veg",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
    items: [
      { id: 701, name: "Tandoori Chicken", description: "Marinated and cooked in tandoor", price: 320, image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop" },
      { id: 702, name: "Tandoori Fish", description: "Fresh fish tandoor style", price: 380, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop" },
      { id: 703, name: "Seekh Kebab", description: "Minced meat kebabs", price: 280, image: "https://images.unsplash.com/photo-1599599810694-f3f0b9e9d8f5?w=400&h=300&fit=crop" },
      { id: 704, name: "Dal Makhani", description: "Creamy lentil curry", price: 200, image: "https://images.unsplash.com/photo-1585246341508-7b964e7b04b9?w=400&h=300&fit=crop" },
    ]
  },
  8: {
    name: "Bakery Bliss",
    cuisine: "Bakery, Breads",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1528005249966-6df7ee46b3e7?w=400&h=300&fit=crop",
    items: [
      { id: 801, name: "Croissant", description: "Buttery French croissant", price: 90, image: "https://images.unsplash.com/photo-1528005249966-6df7ee46b3e7?w=400&h=300&fit=crop" },
      { id: 802, name: "Sourdough Bread", description: "Tangy sourdough loaf", price: 120, image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop" },
      { id: 803, name: "Donut", description: "Glazed chocolate donut", price: 70, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" },
      { id: 804, name: "Cinnamon Roll", description: "Sweet cinnamon roll", price: 100, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop" },
    ]
  }
};

const RestaurantDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = RESTAURANT_MENUS[parseInt(id)];

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Restaurant Not Found</h1>
          <button 
            onClick={() => navigate('/')}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Restaurant Header */}
      <div className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button 
            onClick={() => navigate('/')}
            className="text-orange-500 hover:text-orange-600 font-bold mb-4 flex items-center gap-2"
          >
            ← Back to Restaurants
          </button>
          <div className="flex gap-8 items-start">
            <img 
              src={restaurant.image} 
              alt={restaurant.name}
              className="w-32 h-32 rounded-lg object-cover shadow-md"
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{restaurant.name}</h1>
              <p className="text-gray-600 mb-2">{restaurant.cuisine}</p>
              <p className="text-lg font-bold text-orange-500 mb-4">{restaurant.rating} ⭐ (Rating)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Menu</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurant.items.map(food => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetailsPage;
