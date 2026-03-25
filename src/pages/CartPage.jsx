import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CartPage = () => {
  const navigate = useNavigate();
  const { state, getTotalPrice, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">Your cart is empty</h1>
          <p className="mt-3 text-slate-600">Add dishes from restaurants to see your order summary here.</p>
          <button
            onClick={() => navigate("/")}
            className="mt-7 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Browse food
          </button>
        </div>
      </div>
    );
  }

  const subTotal = getTotalPrice();
  const deliveryCharges = 30;
  const platformFee = 8;
  const finalTotal = subTotal + deliveryCharges + platformFee;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Cart Summary</h1>
          <p className="mt-1 text-sm text-slate-600">Review items and move to payment</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {state.items.map((item) => (
              <article key={item.id} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
                <img src={item.image} alt={item.name} className="h-24 w-full rounded-xl object-cover sm:w-28" />

                <div className="flex flex-1 items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{item.name}</h3>
                    <p className="mt-1 line-clamp-1 text-sm text-slate-600">{item.description}</p>
                    <p className="mt-2 text-sm font-semibold text-slate-800">Rs {item.price}</p>
                  </div>

                  <div className="text-right">
                    <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="h-8 w-8 rounded-lg text-slate-700 transition hover:bg-slate-200"
                      >
                        -
                      </button>
                      <span className="w-8 text-sm font-semibold text-slate-800">{item.quantity}</span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="h-8 w-8 rounded-lg text-slate-700 transition hover:bg-slate-200"
                      >
                        +
                      </button>
                    </div>

                    <p className="mt-2 text-base font-bold text-slate-900">Rs {item.price * item.quantity}</p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="mt-1 text-xs font-semibold text-rose-600 transition hover:text-rose-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
            <h2 className="text-xl font-bold text-slate-900">Bill Details</h2>

            <div className="mt-5 space-y-3 border-b border-slate-200 pb-5 text-sm text-slate-700">
              <div className="flex items-center justify-between">
                <span>Item total</span>
                <span>Rs {subTotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Delivery fee</span>
                <span>Rs {deliveryCharges}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Platform fee</span>
                <span>Rs {platformFee}</span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-lg font-bold text-slate-900">
              <span>To Pay</span>
              <span>Rs {finalTotal}</span>
            </div>

            <button
              onClick={() => navigate("/payment")}
              className="mt-5 w-full rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Proceed to Payment
            </button>

            <button
              onClick={() => navigate("/")}
              className="mt-3 w-full rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Add more items
            </button>

            <div className="mt-4 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-xs text-orange-700">
              Save more: Apply offer codes in the payment page before placing order.
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
