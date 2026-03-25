import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const upiApps = [
  {
    id: "gpay",
    name: "Google Pay",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_Pay_Logo.svg",
  },
  {
    id: "phonepe",
    name: "PhonePe",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/71/PhonePe_Logo.png",
  },
  {
    id: "paytm",
    name: "Paytm",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/55/Paytm_logo.png",
  },
  {
    id: "bhim",
    name: "BHIM UPI",
    logo: "https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg",
  },
  {
    id: "amazonpay",
    name: "Amazon Pay",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Amazon_Pay_logo.svg",
  },
];

function PaymentPage() {
  const navigate = useNavigate();
  const { state, getTotalPrice, clearCart } = useCart();

  const [method, setMethod] = useState("upi");
  const [upiProvider, setUpiProvider] = useState("gpay");
  const [upiId, setUpiId] = useState("");
  const [mobile, setMobile] = useState("");
  const [coupon, setCoupon] = useState("");
  const [processing, setProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [error, setError] = useState("");

  const bill = useMemo(() => {
    const subTotal = getTotalPrice();
    const delivery = 30;
    const platform = 8;
    const discount = coupon.trim().toUpperCase() === "WELCOME50" ? 50 : 0;
    const total = Math.max(0, subTotal + delivery + platform - discount);

    return { subTotal, delivery, platform, discount, total };
  }, [coupon, getTotalPrice]);

  const validateUpiInputs = () => {
    const upiPattern = /^[\w.-]{2,}@[a-zA-Z]{2,}$/;
    const mobilePattern = /^\d{10}$/;

    if (!upiId.trim()) {
      return "Enter your UPI ID.";
    }
    if (!upiPattern.test(upiId.trim())) {
      return "Enter a valid UPI ID (example: yourname@okaxis).";
    }
    if (!mobilePattern.test(mobile.trim())) {
      return "Enter a valid 10-digit mobile number linked to UPI.";
    }
    return "";
  };

  const placeOrder = () => {
    if (state.items.length === 0) {
      navigate("/");
      return;
    }

    if (method === "upi") {
      const validationError = validateUpiInputs();
      if (validationError) {
        setError(validationError);
        return;
      }
    }

    setError("");
    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      clearCart();
      setOrderPlaced(true);

      setTimeout(() => {
        navigate("/");
      }, 1800);
    }, method === "upi" ? 1800 : 600);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl rounded-3xl border border-emerald-200 bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900">
            Order placed successfully
          </h1>
          <p className="mt-3 text-slate-600">
            Redirecting to home...
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Real mobile notifications (SMS/push) need backend integration.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-slate-900">Checkout and Payment</h1>
        <p className="mt-1 text-sm text-slate-600">
          Choose payment option and confirm your order.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <section className="space-y-5 lg:col-span-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">Select Payment Method</h2>

              <label className="mt-4 flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-4 py-3 transition hover:border-orange-300">
                <div>
                  <p className="font-semibold text-slate-900">Pay using UPI</p>
                  <p className="text-xs text-slate-500">Secure UPI collect request</p>
                </div>
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={method === "upi"}
                  onChange={(e) => setMethod(e.target.value)}
                />
              </label>

              {method === "upi" && (
                <div className="mt-4 space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {upiApps.map((provider) => (
                      <button
                        key={provider.id}
                        type="button"
                        onClick={() => setUpiProvider(provider.id)}
                        className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left transition ${
                          upiProvider === provider.id
                            ? "border-orange-400 bg-orange-50"
                            : "border-slate-200 hover:border-orange-300"
                        }`}
                      >
                        <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white p-1">
                          <img
                            src={provider.logo}
                            alt={provider.name}
                            className="h-full w-full object-contain"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-slate-700">{provider.name}</span>
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                        UPI ID
                      </label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-orange-400 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Mobile Number
                      </label>
                      <input
                        type="text"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        placeholder="10-digit number"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-orange-400 focus:bg-white"
                      />
                    </div>
                  </div>

                  <p className="rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-xs text-orange-700">
                    After clicking place order, a collect request will be sent to your selected UPI app.
                  </p>
                </div>
              )}

              <label className="mt-4 flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 px-4 py-3 transition hover:border-orange-300">
                <div>
                  <p className="font-semibold text-slate-900">Cash on Delivery</p>
                  <p className="text-xs text-slate-500">Pay in cash when order arrives</p>
                </div>
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={method === "cod"}
                  onChange={(e) => setMethod(e.target.value)}
                />
              </label>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">Apply Coupon</h2>
              <p className="mt-1 text-xs text-slate-500">Try code WELCOME50 to get Rs 50 off</p>
              <div className="mt-3">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter coupon code"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-orange-400 focus:bg-white"
                />
              </div>
              {error && (
                <p className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                  {error}
                </p>
              )}
            </article>
          </section>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-28">
            <h2 className="text-xl font-bold text-slate-900">Order Bill</h2>

            <div className="mt-4 space-y-3 border-b border-slate-200 pb-5 text-sm text-slate-700">
              <div className="flex items-center justify-between">
                <span>Item total</span>
                <span>Rs {bill.subTotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Delivery fee</span>
                <span>Rs {bill.delivery}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Platform fee</span>
                <span>Rs {bill.platform}</span>
              </div>
              {bill.discount > 0 && (
                <div className="flex items-center justify-between text-emerald-700">
                  <span>Discount</span>
                  <span>- Rs {bill.discount}</span>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between text-lg font-bold text-slate-900">
              <span>Total to pay</span>
              <span>Rs {bill.total}</span>
            </div>

            <button
              onClick={placeOrder}
              disabled={processing}
              className="mt-5 w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {processing ? "Processing Payment..." : "Place Order"}
            </button>

            <button
              onClick={() => navigate("/cart")}
              className="mt-3 w-full rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Back to Cart
            </button>

            <p className="mt-4 text-xs text-slate-500">
              Mobile notification delivery requires backend service integration (SMS/push API).
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;
