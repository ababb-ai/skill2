'use client';

import React from 'react';
import { useCartStore } from '@/store/useCartStore';
import { CartItem } from '@/types/resource';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const { items, total, itemCount, isOpen, removeItem, updateQuantity, clearCart, toggleCart, checkout, isCheckingOut } = useCartStore();

  if (!isOpen) {
    return (
      <button
        onClick={toggleCart}
        className="fixed top-4 right-4 z-40 relative p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 hover:from-blue-700 hover:to-purple-700"
      >
        <ShoppingBag className="w-6 h-6" />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
            {itemCount}
          </span>
        )}
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      {/* 轻微的背景效果，不影响左侧内容 */}
      <div className="absolute inset-0 bg-gradient-to-l from-black/5 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl pointer-events-auto transform transition-transform duration-300 ease-in-out">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-lg font-semibold">购物车</h2>
            <button
              onClick={toggleCart}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingBag className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500">购物车是空的</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item: CartItem) => (
                  <div key={item.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex gap-4">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium line-clamp-2">{item.title}</h3>
                        <p className="text-sm text-gray-500 mb-2">{item.author}</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-lg font-bold text-red-500">¥{item.price}</span>
                            {item.originalPrice && (
                              <span className="text-sm text-gray-400 line-through ml-2">
                                ¥{item.originalPrice}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full border hover:bg-gray-200 transition-colors flex items-center justify-center"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full border hover:bg-gray-200 transition-colors flex items-center justify-center"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t p-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">总计</span>
                <span className="text-2xl font-bold text-red-500">¥{total}</span>
              </div>
              <div className="space-y-2">
                <button 
                  onClick={checkout}
                  disabled={isCheckingOut || items.length === 0}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCheckingOut ? '结算中...' : '立即结算'}
                </button>
                <button
                  onClick={clearCart}
                  disabled={isCheckingOut}
                  className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  清空购物车
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;