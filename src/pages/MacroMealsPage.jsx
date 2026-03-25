import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import api from '../services/api';

const MacroMealsPage = () => {
  const [formData, setFormData] = useState({
    protein: 120,
    carbs: 200,
    fats: 60,
    calories: 2000
  });

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: Number.parseFloat(e.target.value) || 0
    });
  };

  // ⭐ FIXED HANDLE SUBMIT
  const handleSubmit = async () => {
    console.log("API CALLING BRO 🔥");

    setLoading(true);
    setError('');

    try {
      const response = await api.post('/macro-meals/recommend', formData);
      console.log("RESPONSE:", response.data);

      setRecommendations(response.data);
    } catch (err) {
      console.log("ERROR:", err);
      setError('Failed to fetch recommendations. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (meal) => {
    addToCart({
      id: meal.id,
      name: meal.mealName,
      price: meal.price,
      restaurant: meal.restaurantName,
      protein: meal.protein,
      carbs: meal.carbs,
      fats: meal.fats
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-slate-900">
            Macro-Based Healthy Meals
          </h1>
        </div>

        {/* ⭐ FORM */}
        <div className="max-w-md mx-auto mb-16 p-8 bg-white rounded-3xl shadow-xl space-y-6">

          <input
            type="number"
            name="protein"
            value={formData.protein}
            onChange={handleInputChange}
            className="w-full border p-3 rounded"
            placeholder="Protein"
          />

          <input
            type="number"
            name="carbs"
            value={formData.carbs}
            onChange={handleInputChange}
            className="w-full border p-3 rounded"
            placeholder="Carbs"
          />

          <input
            type="number"
            name="fats"
            value={formData.fats}
            onChange={handleInputChange}
            className="w-full border p-3 rounded"
            placeholder="Fats"
          />

          <input
            type="number"
            name="calories"
            value={formData.calories}
            onChange={handleInputChange}
            className="w-full border p-3 rounded"
            placeholder="Calories"
          />

          {/* ⭐ FIXED BUTTON */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-orange-500 text-white p-4 rounded-xl"
          >
            {loading ? "Finding..." : "Get Recommendations"}
          </button>

          {error && <p className="text-red-500">{error}</p>}
        </div>

        {/* ⭐ RECOMMENDATIONS */}
        {recommendations.length > 0 && (
          <div className="grid grid-cols-4 gap-6">
            {recommendations.map((meal) => (
              <div key={meal.id} className="p-6 bg-white rounded-xl shadow">
                <h3 className="font-bold">{meal.mealName}</h3>
                <p>Protein: {meal.protein}</p>
                <p>Carbs: {meal.carbs}</p>
                <p>Fats: {meal.fats}</p>
                <p>₹{meal.price}</p>

                <button
                  onClick={() => handleAddToCart(meal)}
                  className="mt-3 bg-orange-500 text-white px-4 py-2 rounded"
                >
                  Add To Cart
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default MacroMealsPage;