'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, CartState } from '@/types/resource';
import { request } from '@/lib/request';

interface CartStore extends CartState {
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  getTotalPrice: () => number;
  checkout: () => Promise<void>;
  isCheckingOut: boolean;
  checkoutError: string | null;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,
      isOpen: false,
      isCheckingOut: false,
      checkoutError: null,

      addItem: (item: CartItem) => {
        const { items } = get();
        const existingItem = items.find((i) => i.id === item.id);

        let newItems: CartItem[];
        if (existingItem) {
          newItems = items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        } else {
          newItems = [...items, { ...item, quantity: 1, addedAt: new Date() }];
        }

        const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

        set({ items: newItems, total, itemCount });
      },

      removeItem: (id: string) => {
        const { items } = get();
        const newItems = items.filter((item) => item.id !== id);
        const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

        set({ items: newItems, total, itemCount });
      },

      updateQuantity: (id: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        const { items } = get();
        const newItems = items.map((item) =>
          item.id === id ? { ...item, quantity } : item
        );
        const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);

        set({ items: newItems, total, itemCount });
      },

      clearCart: () => {
        set({ items: [], total: 0, itemCount: 0 });
      },

      toggleCart: () => {
        set((state) => ({ isOpen: !state.isOpen }));
      },

      getTotalPrice: () => {
        return get().total;
      },

      checkout: async () => {
        const { items, total } = get();
        if (items.length === 0) return;

        set({ isCheckingOut: true, checkoutError: null });
        try {
          // 1. Create Order
          const ordernumber = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
          const orderRes: any = await request('/orders/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ordernumber,
              status: 'pending',
              totalamount: total,
              paymentstatus: 'unpaid',
            }),
          });
          
          const orderId = orderRes; // The response data is the order ID

          // 2. Create Order Items
          for (const item of items) {
            await request('/orderitems/add', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                orderid: orderId,
                resourcename: item.title,
                quantity: item.quantity,
                unitprice: item.price,
              }),
            });
          }

          // 3. Clear cart on success
          set({ items: [], total: 0, itemCount: 0, isCheckingOut: false, isOpen: false });
          alert('结算成功！订单号: ' + ordernumber);
        } catch (error: any) {
          console.error('Checkout failed:', error);
          set({ isCheckingOut: false, checkoutError: error.message || '结算失败，请稍后重试' });
          alert('结算失败：' + (error.message || '未知错误'));
        }
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items, total: state.total, itemCount: state.itemCount }),
    }
  )
);