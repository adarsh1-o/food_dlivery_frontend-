import React, { useState } from "react";
import PropTypes from "prop-types";
import { useCart } from "../context/CartContext";

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(food);
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-48 overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          onError={(e) => {
            e.currentTarget.src = "https://picsum.photos/seed/food-fallback/1000/700";
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-4 pb-3 pt-10 text-white">
          <p className="text-xs font-semibold uppercase tracking-wider text-orange-200">{food.restaurant}</p>
          <p className="text-sm">{food.cuisine}</p>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold leading-tight text-slate-900">{food.name}</h3>
          <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">{food.rating}</span>
        </div>

        <p className="line-clamp-2 text-sm text-slate-600">{food.description}</p>

        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-slate-900">Rs {food.price}</p>
          <button
            onClick={handleAdd}
            className={`rounded-xl px-4 py-2 text-sm font-semibold text-white transition ${
              added ? "bg-emerald-600 hover:bg-emerald-600" : "bg-orange-500 hover:bg-orange-600"
            }`}
          >
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
};

FoodCard.propTypes = {
  food: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    restaurant: PropTypes.string.isRequired,
    cuisine: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
  }).isRequired,
};

export default FoodCard;
