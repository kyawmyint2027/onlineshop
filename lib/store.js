"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import defaultConfig from "../shop.config.json";

const CONFIG_KEY = "os5_config";
const CART_KEY = "os5_cart";
const ORDERS_KEY = "os5_orders";

const StoreContext = createContext(null);

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [config, setConfigState] = useState(defaultConfig);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setConfigState(load(CONFIG_KEY, defaultConfig));
    setCart(load(CART_KEY, []));
    setOrders(load(ORDERS_KEY, []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, ready]);

  useEffect(() => {
    document.documentElement.style.setProperty("--primary", config.shop.primaryColor || "#e11d48");
    document.title = config.shop.name;
  }, [config]);

  const setConfig = useCallback((next) => {
    setConfigState(next);
    localStorage.setItem(CONFIG_KEY, JSON.stringify(next));
  }, []);

  const resetConfig = useCallback(() => {
    localStorage.removeItem(CONFIG_KEY);
    setConfigState(defaultConfig);
  }, []);

  const addToCart = (productId, qty = 1) =>
    setCart((c) => {
      const found = c.find((i) => i.id === productId);
      if (found) return c.map((i) => (i.id === productId ? { ...i, qty: i.qty + qty } : i));
      return [...c, { id: productId, qty }];
    });

  const updateQty = (productId, qty) =>
    setCart((c) => (qty <= 0 ? c.filter((i) => i.id !== productId) : c.map((i) => (i.id === productId ? { ...i, qty } : i))));

  const clearCart = () => setCart([]);

  const cartItems = cart
    .map((i) => ({ ...i, product: config.products.find((p) => p.id === i.id) }))
    .filter((i) => i.product);

  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.qty, 0);
  const deliveryFee =
    subtotal === 0 || (config.shop.freeDeliveryOver && subtotal >= config.shop.freeDeliveryOver) ? 0 : Number(config.shop.deliveryFee || 0);

  const saveOrder = (order) => {
    const next = [order, ...load(ORDERS_KEY, [])];
    localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
    setOrders(next);
  };

  const updateOrders = (next) => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
    setOrders(next);
  };

  return (
    <StoreContext.Provider
      value={{ config, setConfig, resetConfig, cart, cartItems, addToCart, updateQty, clearCart, subtotal, deliveryFee, orders, saveOrder, updateOrders, ready }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);

export function money(n, config) {
  return `${Number(n || 0).toLocaleString("en-US")} ${config?.shop?.currency || "ကျပ်"}`;
}

export const withBase = (path) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
