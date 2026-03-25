import React, { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { foods } from "../data/foods";

const Navbar = ({ onSearch, searchQuery = "" }) => {
  const { getItemCount } = useCart();
  const itemCount = getItemCount();
  const [query, setQuery] = useState(searchQuery);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setQuery(searchQuery);
  }, [searchQuery]);

  const suggestions = useMemo(() => {
    const uniqueTerms = new Set();
    foods.forEach((food) => {
      uniqueTerms.add(food.name);
      uniqueTerms.add(food.restaurant);
    });

    if (!query.trim()) {
      return [];
    }

    return [...uniqueTerms]
      .filter((term) => term.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 6);
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query.trim());
    }
    navigate("/");
    setShowSuggestions(false);
  };

  const handleSuggestionClick = (term) => {
    setQuery(term);
    if (onSearch) {
      onSearch(term);
    }
    navigate("/");
    setShowSuggestions(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[80px] flex-wrap items-center justify-between gap-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-2xl bg-orange-100 p-2">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-orange-600" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 12h16M6 7h12M6 17h12" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight text-slate-900">BiteRoute</p>
              <p className="text-xs text-slate-500">Fast delivery in your area</p>
            </div>
          </Link>

          <div className="order-3 w-full md:order-none md:max-w-xl md:flex-1">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                </span>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    const value = e.target.value;
                    setQuery(value);
                    setShowSuggestions(true);
                    if (onSearch) {
                      onSearch(value.trim());
                    }
                    if (location.pathname !== "/") {
                      navigate("/");
                    }
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 120)}
                  placeholder="Search restaurants or dishes"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-12 pr-24 text-sm font-medium text-slate-700 outline-none transition focus:border-orange-400 focus:bg-white"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Search
                </button>
              </div>

              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[56px] z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                  {suggestions.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onMouseDown={() => handleSuggestionClick(term)}
                      className="block w-full border-b border-slate-100 px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-orange-50 last:border-b-0"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </form>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block"
            >
              Home
            </Link>

            <Link
              to="/macro-meals"
              className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block"
            >
              Healthy Meals
            </Link>

            <Link
              to="/cart"
              className="relative flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-100"
            >
              Cart
              {itemCount > 0 && (
                <span className="flex h-6 min-w-[24px] items-center justify-center rounded-full bg-orange-500 px-2 text-xs font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

Navbar.propTypes = {
  onSearch: PropTypes.func,
  searchQuery: PropTypes.string,
};

export default Navbar;
