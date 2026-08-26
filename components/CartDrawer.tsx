"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, cartTotal, showToast } =
    useApp();

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    showToast("Checkout initiated! Thank you for supporting ENIAC.");
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-on-surface/40 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-surface border-l border-surface-container-highest p-6 flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-surface-container-highest pb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-primary" />
              <h2 className="font-headline-md text-headline-md text-on-surface">Your Cart</h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-on-surface-variant hover:text-primary rounded-full hover:bg-surface-container transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto py-6 space-y-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center text-on-surface-variant gap-4">
                <ShoppingBag className="w-16 h-16 text-outline-variant" />
                <p className="font-body-lg text-body-lg">Your cart is empty.</p>
                <p className="font-body-md text-body-md text-outline">
                  Browse our official merchandise to show your ENIAC pride!
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.id}-${item.size || "def"}`}
                  className="flex items-center gap-4 bg-surface-container-low p-4 rounded-2xl border border-surface-variant"
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-label-md text-label-md text-on-surface line-clamp-1">
                      {item.title}
                    </h3>
                    {item.size && (
                      <span className="font-label-sm text-xs text-outline bg-white px-2 py-0.5 rounded border border-outline-variant/30">
                        Size: {item.size}
                      </span>
                    )}
                    <div className="font-label-md text-label-md text-primary font-bold mt-1">
                      ${item.price.toFixed(2)}
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="text-error hover:opacity-80 p-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="flex items-center gap-2 bg-white rounded-lg px-2 py-1 border border-outline-variant/30">
                      <button
                        onClick={() => updateQuantity(item.id, item.size, -1)}
                        className="text-on-surface hover:text-primary"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-label-sm text-xs text-on-surface font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.size, 1)}
                        className="text-on-surface hover:text-primary"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cart.length > 0 && (
            <div className="border-t border-surface-container-highest pt-4 space-y-4">
              <div className="flex justify-between items-center font-headline-md text-headline-md text-on-surface">
                <span>Total:</span>
                <span className="text-primary font-bold">${cartTotal.toFixed(2)}</span>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full py-4 rounded-full gradient-bg text-on-primary font-label-md text-label-md flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-lg"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
