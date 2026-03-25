import React, { useMemo } from "react";
import PropTypes from "prop-types";
import { foods } from "../data/foods";
import FoodCard from "../components/FoodCard";

const HomePage = ({ searchQuery = "", onSearch }) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFoods = useMemo(() => {
    if (!normalizedQuery) {
      return foods;
    }

    return foods.filter((food) => {
      const searchSource = [
        food.name,
        food.description,
        food.restaurant,
        food.cuisine,
        ...(food.tags || []),
      ]
        .join(" ")
        .toLowerCase();

      return searchSource.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const topRestaurants = useMemo(() => {
    const grouped = foods.reduce((acc, food) => {
      const key = food.restaurant;
      if (!acc[key]) {
        acc[key] = {
          name: food.restaurant,
          cuisine: food.cuisine,
          rating: food.rating,
          deliveryTime: food.deliveryTime,
          image: food.image,
          itemCount: 0,
        };
      }
      acc[key].itemCount += 1;
      return acc;
    }, {});

    let restaurants = Object.values(grouped).sort((a, b) => b.rating - a.rating);

    if (normalizedQuery) {
      restaurants = restaurants.filter((restaurant) => {
        const source = `${restaurant.name} ${restaurant.cuisine}`.toLowerCase();
        return source.includes(normalizedQuery);
      });
    }

    return restaurants.slice(0, 6);
  }, [normalizedQuery]);

  const handleRestaurantSelect = (restaurantName) => {
    if (onSearch) {
      onSearch(restaurantName);
    }
    window.scrollTo({ top: 420, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_20%_20%,#fdba74,transparent_40%),radial-gradient(circle_at_80%_0%,#fb7185,transparent_45%),linear-gradient(120deg,#0f172a,#1e293b)] px-6 py-8 text-white sm:px-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 left-24 h-44 w-44 rounded-full bg-orange-300/20 blur-2xl" />
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-200">Delivering now</p>
          <h1 className="mt-2 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">Your cravings, delivered faster than your hunger.</h1>
          <p className="mt-3 max-w-xl text-sm text-slate-200 sm:text-base">Search restaurants or dishes, compare ratings, and place your order in minutes.</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {["Biryani", "Pizza", "Burger", "Dessert", "South Indian"].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onSearch && onSearch(tag)}
                className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Top Restaurants</h2>
            <p className="text-sm text-slate-600">Select a restaurant to filter dishes instantly</p>
          </div>
        </div>

        {topRestaurants.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">No restaurants found for "{searchQuery}".</div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topRestaurants.map((restaurant) => (
              <article key={restaurant.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="relative">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    onError={(e) => {
                      e.currentTarget.src = "https://picsum.photos/seed/restaurant-fallback/1000/700";
                    }}
                    className="h-40 w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/70 to-transparent px-4 pb-2 pt-8 text-xs font-semibold text-orange-100">
                    Free delivery above Rs 249
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-slate-900">{restaurant.name}</h3>
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">{restaurant.rating}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{restaurant.cuisine}</p>
                  <p className="mt-2 text-xs text-slate-500">{restaurant.deliveryTime} | {restaurant.itemCount} popular items</p>
                  <button
                    type="button"
                    onClick={() => handleRestaurantSelect(restaurant.name)}
                    className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    View Dishes
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Popular Dishes</h2>
            <p className="text-sm text-slate-600">Tap Add to send directly to cart</p>
          </div>
          <div className="flex items-center gap-2">
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearch && onSearch("")}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Clear Search
              </button>
            )}
            <p className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm">{filteredFoods.length} results</p>
          </div>
        </div>

        {filteredFoods.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">No items found for "{searchQuery}". Try restaurant names or dish names.</div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredFoods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

HomePage.propTypes = {
  searchQuery: PropTypes.string,
  onSearch: PropTypes.func,
};

export default HomePage;
