import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Product, getStoredProducts } from "@/lib/store";
import { toast } from "sonner";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
  selectedImg?: string;
}

interface CartContextType {
  items: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, size?: string, color?: string, quantity?: number) => void;
  removeFromCart: (productId: string, size?: string, color?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  priceUpdatedNotice: boolean;
  dismissPriceUpdatedNotice: () => void;
}

const CART_STORAGE_KEY = "threads_of_eden_cart_v1";
const LEGACY_CART_KEY = "thread_and_roots_cart";

export function resolveVariantImage(product: Product, colorName?: string): string {
  if (colorName && product.colors && product.colors.length > 0) {
    const matched = product.colors.find(
      (c) => c.name.toLowerCase() === colorName.toLowerCase(),
    );
    if (matched?.img) return matched.img;
  }
  if (colorName && product.colorImages && product.colorImages[colorName]) {
    return product.colorImages[colorName];
  }
  return product.img;
}

export const DEFAULT_CART_CONTEXT: CartContextType = {
  items: [],
  cartOpen: false,
  setCartOpen: () => {},
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  cartCount: 0,
  cartTotal: 0,
  priceUpdatedNotice: false,
  dismissPriceUpdatedNotice: () => {},
};

const CartContext = createContext<CartContextType>(DEFAULT_CART_CONTEXT);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [priceUpdatedNotice, setPriceUpdatedNotice] = useState(false);

  const revalidateCartItems = useCallback((rawItems: CartItem[], notifyOnDiff: boolean): CartItem[] => {
    const latestProducts = getStoredProducts();
    let anyChanged = false;
    const updated = rawItems.map((entry) => {
      const canonical = latestProducts.find((p) => p.id === entry.product.id);
      if (!canonical) return entry;
      const isFrame = canonical.category.includes("Photo Frame");
      const matchedVariant =
        isFrame && entry.selectedSize
          ? canonical.variants?.find((v) => v.size === entry.selectedSize)
          : undefined;
      const latestPrice = matchedVariant?.price || canonical.price;
      const latestOriginalPrice = matchedVariant?.originalPrice || canonical.originalPrice;

      if (
        entry.product.price !== latestPrice ||
        entry.product.originalPrice !== latestOriginalPrice
      ) {
        anyChanged = true;
      }

      return {
        ...entry,
        product: {
          ...canonical,
          price: latestPrice,
          originalPrice: latestOriginalPrice,
        },
        selectedImg: entry.selectedImg || resolveVariantImage(canonical, entry.selectedColor),
      };
    });

    if (anyChanged && notifyOnDiff) {
      setPriceUpdatedNotice(true);
      toast.info("Some item prices in your bag were updated to our latest pricing.");
    }
    return updated;
  }, []);

  // Load from localStorage once on mount and revalidate against current catalog pricing
  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(CART_STORAGE_KEY) || localStorage.getItem(LEGACY_CART_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (entry: any) =>
              entry &&
              entry.product &&
              typeof entry.product.id === "string" &&
              typeof entry.product.name === "string" &&
              typeof entry.product.price === "string" &&
              typeof entry.quantity === "number" &&
              entry.quantity > 0,
          );
          setItems(revalidateCartItems(valid, true));
        }
      }
    } catch (e) {
      console.error("Error loading cart from storage", e);
    } finally {
      setHasHydrated(true);
    }
  }, [revalidateCartItems]);

  // Revalidate cart items whenever store products are updated (e.g. from Admin Console)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onStoreUpdate = () => {
      setItems((prev) => (prev.length > 0 ? revalidateCartItems(prev, true) : prev));
    };
    window.addEventListener("thread_roots_store_updated", onStoreUpdate);
    return () => window.removeEventListener("thread_roots_store_updated", onStoreUpdate);
  }, [revalidateCartItems]);

  // Save to localStorage only after initial hydration so we never overwrite saved items with []
  useEffect(() => {
    if (!hasHydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error("Error saving cart to storage", e);
    }
  }, [items, hasHydrated]);

  const addToCart = (product: Product, size?: string, color?: string, quantity = 1) => {
    const qtyToAdd = Math.max(1, Math.floor(quantity));
    const isFrame = product.category.includes("Photo Frame");
    if (isFrame && !size) return;

    const selectedVariant =
      isFrame && size
        ? product.variants?.find((variant) => variant.size === size)
        : undefined;
    if (isFrame && (!selectedVariant || selectedVariant.inStock === false)) return;

    const pricedProduct =
      selectedVariant
        ? {
            ...product,
            price: selectedVariant.price,
            originalPrice: selectedVariant.originalPrice,
            inStock: selectedVariant.inStock !== false,
          }
        : product;

    const defaultSize =
      size || (product.sizes && product.sizes.length > 0 ? product.sizes[0] : "M");
    const defaultColor =
      color || (product.colors && product.colors.length > 0 ? product.colors[0].name : "Standard");
    const variantImg = resolveVariantImage(pricedProduct, defaultColor);

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          (item.selectedSize || "M") === defaultSize &&
          (item.selectedColor || "Standard").toLowerCase() === defaultColor.toLowerCase(),
      );

      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? {
                ...item,
                product: pricedProduct,
                selectedImg: variantImg,
                quantity: item.quantity + qtyToAdd,
              }
            : item,
        );
      }
      return [
        ...prev,
        {
          product: pricedProduct,
          quantity: qtyToAdd,
          selectedSize: defaultSize,
          selectedColor: defaultColor,
          selectedImg: variantImg,
        },
      ];
    });
    setCartOpen(true);
  };

  const removeFromCart = (productId: string, size?: string, color?: string) => {
    setItems((prev) =>
      prev.filter((item) => {
        const sameProduct = item.product.id === productId;
        const sameSize = size === undefined || item.selectedSize === size;
        const sameColor =
          color === undefined ||
          (item.selectedColor || "").toLowerCase() === color.toLowerCase();
        return !(sameProduct && sameSize && sameColor);
      }),
    );
  };

  const updateQuantity = (productId: string, quantity: number, size?: string, color?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        const sameProduct = item.product.id === productId;
        const sameSize = size === undefined || item.selectedSize === size;
        const sameColor =
          color === undefined ||
          (item.selectedColor || "").toLowerCase() === color.toLowerCase();
        return sameProduct && sameSize && sameColor ? { ...item, quantity } : item;
      }),
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const parsePrice = (priceStr: string) => {
    if (!priceStr) return 0;
    const cleaned = priceStr.replace(/[^0-9]/g, "");
    return parseInt(cleaned, 10) || 0;
  };

  const cartTotal = items.reduce(
    (sum, item) => sum + parsePrice(item.product.price) * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        cartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        priceUpdatedNotice,
        dismissPriceUpdatedNotice: () => setPriceUpdatedNotice(false),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  return context || DEFAULT_CART_CONTEXT;
}
