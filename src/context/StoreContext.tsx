import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  Product,
  StoreSettings,
  Order,
  INITIAL_PRODUCTS,
  INITIAL_CATEGORIES,
  INITIAL_SETTINGS,
  INITIAL_ORDERS,
  getStoredProducts,
  saveStoredProducts,
  getStoredCategories,
  saveStoredCategories,
  getStoredSettings,
  saveStoredSettings,
  getStoredOrders,
  saveStoredOrders,
  resetStoreToDefaults,
  applyOfficialCatalogMetadata,
  mergeCanonicalProducts,
} from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase";
import {
  fetchStoreSnapshot,
  upsertProductToSupabase,
  deleteProductFromSupabase,
  syncCategoriesToSupabase,
  deleteCategoryFromSupabase,
  saveSettingsToSupabase,
  insertOrderToSupabase,
  updateOrderStatusInSupabase,
  seedSupabaseFromDefaults,
} from "@/lib/backend";

interface StoreContextType {
  products: Product[];
  categories: string[];
  settings: StoreSettings;
  orders: Order[];
  isBackendConnected: boolean;
  isSyncing: boolean;
  addProduct: (product: Omit<Product, "id"> & { id?: string }) => Product;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleStock: (id: string) => void;
  addCategory: (category: string) => { ok: boolean; error?: string };
  editCategory: (oldName: string, newName: string) => void;
  deleteCategory: (category: string) => void;
  updateSettings: (updates: Partial<StoreSettings>) => void;
  addOrder: (order: Omit<Order, "id" | "createdAt">) => Order;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
  resetDefaults: () => void;
  seedBackend: () => Promise<{ ok: boolean; message: string }>;
  getProduct: (id: string) => Product | undefined;
}

export const DEFAULT_STORE_CONTEXT: StoreContextType = {
  products: INITIAL_PRODUCTS,
  categories: INITIAL_CATEGORIES,
  settings: INITIAL_SETTINGS,
  orders: INITIAL_ORDERS,
  isBackendConnected: false,
  isSyncing: false,
  addProduct: (product) => ({
    ...product,
    id: product.id || "prod_" + Math.random().toString(36).slice(2, 8),
    details: product.details || [],
    sizes: product.sizes || ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    colors: product.colors || [],
    inStock: product.inStock !== false,
    stockCount: product.stockCount || 10,
  }),
  updateProduct: () => {},
  deleteProduct: () => {},
  toggleStock: () => {},
  addCategory: () => ({ ok: false }),
  editCategory: () => {},
  deleteCategory: () => {},
  updateSettings: () => {},
  addOrder: (order) => ({
    ...order,
    id: "ORD-" + Math.floor(10000 + Math.random() * 90000),
    createdAt: new Date().toISOString(),
  }),
  updateOrderStatus: () => {},
  resetDefaults: () => {},
  seedBackend: async () => ({ ok: false, message: "StoreProvider not mounted" }),
  getProduct: (id: string) => INITIAL_PRODUCTS.find((p) => p.id === id),
};

const StoreContext = createContext<StoreContextType>(DEFAULT_STORE_CONTEXT);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<string[]>(INITIAL_CATEGORIES);
  const [settings, setSettings] = useState<StoreSettings>(INITIAL_SETTINGS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [isSyncing, setIsSyncing] = useState(false);
  const isBackendConnected = isSupabaseConfigured();

  // Sync state from local storage
  const syncFromStorage = useCallback(() => {
    setProducts(getStoredProducts());
    setCategories(getStoredCategories());
    setSettings(getStoredSettings());
    setOrders(getStoredOrders());
  }, []);

  // Hydrate from Supabase if configured
  const syncFromBackend = useCallback(async () => {
    if (!isBackendConnected) return;
    setIsSyncing(true);
    try {
      const snapshot = await fetchStoreSnapshot();
      if (snapshot.products) {
        const canonicalProducts = applyOfficialCatalogMetadata(
          mergeCanonicalProducts(snapshot.products),
        );
        setProducts(canonicalProducts);
        saveStoredProducts(canonicalProducts);
      }
      if (snapshot.categories) {
        setCategories(snapshot.categories);
        saveStoredCategories(snapshot.categories);
      }
      if (snapshot.settings) {
        setSettings(snapshot.settings);
        saveStoredSettings(snapshot.settings);
      }
      if (snapshot.orders) {
        setOrders(snapshot.orders);
        saveStoredOrders(snapshot.orders);
      }
    } finally {
      setIsSyncing(false);
    }
  }, [isBackendConnected]);

  // Initial load
  useEffect(() => {
    syncFromStorage();
    syncFromBackend();

    const handleCustomUpdate = () => {
      syncFromStorage();
    };

    const handleStorageEvent = (e: StorageEvent) => {
      if (e.key?.startsWith("thread_roots_") || e.key?.startsWith("arovia_apparel_")) {
        syncFromStorage();
      }
    };

    window.addEventListener("thread_roots_store_updated", handleCustomUpdate);
    window.addEventListener("arovia_store_updated", handleCustomUpdate);
    window.addEventListener("storage", handleStorageEvent);

    return () => {
      window.removeEventListener("thread_roots_store_updated", handleCustomUpdate);
      window.removeEventListener("arovia_store_updated", handleCustomUpdate);
      window.removeEventListener("storage", handleStorageEvent);
    };
  }, [syncFromStorage, syncFromBackend]);

  const addProduct = (newProdData: Omit<Product, "id"> & { id?: string }): Product => {
    const slug =
      newProdData.id ||
      newProdData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
        "-" +
        Math.random().toString(36).substring(2, 6);
    const newProduct: Product = {
      ...newProdData,
      id: slug,
      details: newProdData.details || [],
      sizes: newProdData.sizes || ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"],
      colors: newProdData.colors || [{ name: "Standard", hex: "#47352F" }],
      inStock: newProdData.inStock ?? true,
      stockCount: newProdData.stockCount ?? 20,
    };

    const updated = [newProduct, ...products];
    setProducts(updated);
    saveStoredProducts(updated);
    void upsertProductToSupabase(newProduct);
    return newProduct;
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    let updatedItem: Product | undefined;
    const updated = products.map((p) => {
      if (p.id === id) {
        updatedItem = { ...p, ...updates };
        return updatedItem;
      }
      return p;
    });
    setProducts(updated);
    saveStoredProducts(updated);
    if (updatedItem) void upsertProductToSupabase(updatedItem);
  };

  const deleteProduct = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
    saveStoredProducts(updated);
    void deleteProductFromSupabase(id);
  };

  const toggleStock = (id: string) => {
    let toggledItem: Product | undefined;
    const updated = products.map((p) => {
      if (p.id === id) {
        toggledItem = { ...p, inStock: !p.inStock };
        return toggledItem;
      }
      return p;
    });
    setProducts(updated);
    saveStoredProducts(updated);
    if (toggledItem) void upsertProductToSupabase(toggledItem);
  };

  const addCategory = (categoryName: string): { ok: boolean; error?: string } => {
    const trimmed = categoryName.trim();
    if (!trimmed) {
      return { ok: false, error: "Category name cannot be empty." };
    }
    if (categories.some((c) => c.toLowerCase() === trimmed.toLowerCase())) {
      return { ok: false, error: `Category "${trimmed}" already exists.` };
    }
    const updated = [...categories, trimmed];
    setCategories(updated);
    saveStoredCategories(updated);
    void syncCategoriesToSupabase(updated).then((res) => {
      if (!res.ok && res.message) console.error("Failed to sync category:", res.message);
    });
    return { ok: true };
  };

  const editCategory = (oldName: string, newName: string) => {
    const trimmedNew = newName.trim();
    if (!trimmedNew || oldName === "All" || trimmedNew === oldName) return;
    const updatedCategories = categories.map((c) => (c === oldName ? trimmedNew : c));
    setCategories(updatedCategories);
    saveStoredCategories(updatedCategories);
    void deleteCategoryFromSupabase(oldName).then(() => syncCategoriesToSupabase(updatedCategories));

    const updatedProducts = products.map((p) => {
      if (p.category === oldName) {
        const next = { ...p, category: trimmedNew };
        void upsertProductToSupabase(next);
        return next;
      }
      return p;
    });
    setProducts(updatedProducts);
    saveStoredProducts(updatedProducts);
  };

  const deleteCategory = (categoryName: string) => {
    if (categoryName === "All") return;
    const updated = categories.filter((c) => c !== categoryName);
    setCategories(updated);
    saveStoredCategories(updated);
    void deleteCategoryFromSupabase(categoryName);
  };

  const updateSettings = (updates: Partial<StoreSettings>) => {
    const updated: StoreSettings = {
      ...settings,
      ...updates,
      hero: {
        ...settings.hero,
        ...(updates.hero || {}),
      },
      announcement: {
        ...settings.announcement,
        ...(updates.announcement || {}),
      },
      contact: {
        ...settings.contact,
        ...(updates.contact || {}),
      },
    };
    setSettings(updated);
    saveStoredSettings(updated);
    void saveSettingsToSupabase(updated);
  };

  const addOrder = (orderData: Omit<Order, "id" | "createdAt">): Order => {
    const newOrder: Order = {
      ...orderData,
      id: "ORD-" + Math.floor(10000 + Math.random() * 90000),
      createdAt: new Date().toISOString(),
    };
    const updated = [newOrder, ...orders];
    setOrders(updated);
    saveStoredOrders(updated);
    void insertOrderToSupabase(newOrder);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    const updated = orders.map((o) => (o.id === orderId ? { ...o, status } : o));
    setOrders(updated);
    saveStoredOrders(updated);
    void updateOrderStatusInSupabase(orderId, status);
  };

  const resetDefaults = () => {
    resetStoreToDefaults();
    syncFromStorage();
  };

  const seedBackend = async () => {
    setIsSyncing(true);
    try {
      return await seedSupabaseFromDefaults(products, categories, settings);
    } finally {
      setIsSyncing(false);
    }
  };

  const getProduct = (id: string): Product | undefined => {
    return products.find((p) => p.id === id);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        settings,
        orders,
        isBackendConnected,
        isSyncing,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleStock,
        addCategory,
        editCategory,
        deleteCategory,
        updateSettings,
        addOrder,
        updateOrderStatus,
        resetDefaults,
        seedBackend,
        getProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  return context || DEFAULT_STORE_CONTEXT;
}
