import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck } from "lucide-react";
import { useCartDrawer } from "./CartDrawerContext";

const FREE_SHIPPING_THRESHOLD = 999;

const CartDrawer = () => {
  const {
    isOpen,
    closeDrawer,
    cart,
    itemCount,
    updateQuantity,
    removeItem,
  } = useCartDrawer();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, closeDrawer]);

  const subtotal = cart.totalPrice || 0;
  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-neutral-200 shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                <h2 className="text-xs uppercase tracking-[0.2em] font-semibold">
                  Your Bag ({itemCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close bag"
                className="p-1.5 hover:bg-neutral-100 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="px-5 py-3 bg-neutral-50 border-b border-neutral-200">
              <div className="flex items-center gap-2 text-xs text-neutral-700 mb-2">
                <Truck className="w-3.5 h-3.5 flex-shrink-0" />
                {remaining === 0 ? (
                  <span className="font-medium">
                    You unlocked <strong>FREE shipping</strong>!
                  </span>
                ) : (
                  <span>
                    Add <strong>₹{remaining.toLocaleString("en-IN")}</strong> more for{" "}
                    <strong>FREE shipping</strong>
                  </span>
                )}
              </div>
              <div className="w-full h-1 bg-neutral-200 overflow-hidden">
                <motion.div
                  className="h-full bg-black"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-neutral-100">
              {cart.items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-8 h-8 text-neutral-300 mb-3" />
                  <p className="text-sm font-medium text-neutral-900">
                    Your shopping bag is empty
                  </p>
                  <p className="text-xs text-neutral-500 mt-1 mb-5">
                    Explore our latest Zudio drops to add items.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      navigate("/shop");
                    }}
                    className="bg-black text-white px-6 py-2.5 text-xs uppercase tracking-wider font-semibold cursor-pointer"
                  >
                    Explore Shop
                  </button>
                </div>
              ) : (
                cart.items.map((item) => (
                  <div key={item._id} className="py-4 flex gap-3.5">
                    <img
                      src={item.product?.images?.[0] || "/images/prod-hoodie.jpg"}
                      alt={item.product?.name}
                      onClick={() => {
                        closeDrawer();
                        navigate(`/product/${item.product._id}`, {
                          state: { product: item.product },
                        });
                      }}
                      className="w-16 h-20 object-cover object-top bg-neutral-100 border border-neutral-200 flex-shrink-0 cursor-pointer"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs uppercase tracking-wider text-neutral-500">
                            {item.product?.brand}
                          </p>
                          <p className="text-sm font-medium text-neutral-900 truncate">
                            {item.product?.name}
                          </p>
                        </div>
                        <p className="text-sm font-semibold">
                          ₹
                          {Number(
                            (item.product?.price || 0) * (item.quantity || 1)
                          ).toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center border border-neutral-300">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item._id, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            className="p-1.5 hover:bg-neutral-100 disabled:opacity-40 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item._id, item.quantity + 1)
                            }
                            className="p-1.5 hover:bg-neutral-100 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item._id)}
                          aria-label="Remove item"
                          className="text-neutral-400 hover:text-red-600 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.items.length > 0 && (
              <div className="p-5 border-t border-neutral-200 bg-neutral-50 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-600">Subtotal</span>
                  <span className="text-base font-bold">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      navigate("/cart");
                    }}
                    className="border border-black bg-white text-black py-3 text-xs uppercase tracking-wider font-semibold hover:bg-neutral-100 transition cursor-pointer"
                  >
                    View Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      closeDrawer();
                      navigate("/checkout");
                    }}
                    className="bg-black text-white py-3 text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Checkout
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
