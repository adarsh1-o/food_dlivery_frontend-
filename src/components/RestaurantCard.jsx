import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  return (
    <Link to={`/restaurant/${restaurant.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2 cursor-pointer">
        {/* Restaurant Image */}
        <div className="relative overflow-hidden bg-gray-200 h-48">
          <img 
            src={restaurant.image} 
            alt={restaurant.name} 
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            {restaurant.rating} ⭐
          </div>
        </div>

        {/* Restaurant Info */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-800 mb-1">{restaurant.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{restaurant.cuisine}</p>
          
          {/* Details */}
          <div className="flex justify-between items-center text-xs text-gray-500 mb-2">
            <span>⏱️ {restaurant.deliveryTime}</span>
            <span>💰 {restaurant.minOrder}</span>
          </div>

          <p className="text-sm text-gray-600">{restaurant.itemCount} items available</p>
        </div>
      </div>
    </Link>
  );
};

RestaurantCard.propTypes = {
  restaurant: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    cuisine: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    deliveryTime: PropTypes.string.isRequired,
    minOrder: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    itemCount: PropTypes.number.isRequired,
  }).isRequired,
};

export default RestaurantCard;