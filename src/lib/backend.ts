import { supabase, isSupabaseConfigured } from "./supabase";
import {
  Product,
  StoreSettings,
  Order,
  INITIAL_PRODUCTS,
  INITIAL_CATEGORIES,
  INITIAL_SETTINGS,
} from "./store";

/* ----------------------------- Row Mappers ----------------------------- */

function mapRowToProduct(row: Record<string, any>): Product {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    department: row.department ?? undefined,
    subCategory: row.sub_category ?? undefined,
    price: row.price,
    originalPrice: row.original_price ?? undefined,
    note: row.note ?? "",
    description: row.description ?? "",
    img: row.img ?? "",
    images: Array.isArray(row.images) ? row.images : [],
    colorImages: row.color_images && typeof row.color_images === "object" ? row.color_images : undefined,
    details: Array.isArray(row.details) ? row.details : [],
    sizes: Array.isArray(row.sizes) ? row.sizes : [],
    variants: Array.isArray(row.variants) ? row.variants : undefined,
    colors: Array.isArray(row.colors) ? row.colors : [],
    inStock: row.in_stock !== false,
    stockCount: typeof row.stock_count === "number" ? row.stock_count : 20,
    isFeatured: Boolean(row.is_featured),
    isNewArrival: Boolean(row.is_new_arrival),
    badge: row.badge ?? undefined,
  };
}

function mapRowToOrder(row: Record<string, any>): Order {
  return {
    id: row.id,
    customerName: row.customer_name,
    email: row.customer_email,
    phone: row.customer_phone ?? "",
    address: row.shipping_address,
    city: row.city ?? "",
    pincode: row.pincode ?? "",
    items: Array.isArray(row.items) ? row.items : [],
    subtotal: Number(row.subtotal ?? 0),
    tax: Number(row.tax ?? 0),
    shipping: Number(row.shipping ?? 0),
    total: Number(row.total ?? 0),
    paymentMethod: row.payment_method === "cod" ? "cod" : "razorpay",
    status: row.status ?? "Pending",
    createdAt: row.created_at ?? new Date().toISOString(),
  };
}

function mapRowToSettings(row: Record<string, any>): StoreSettings {
  return {
    brandName: row.brand_name || INITIAL_SETTINGS.brandName,
    brandTagline: row.brand_tagline || INITIAL_SETTINGS.brandTagline,
    hero: { ...INITIAL_SETTINGS.hero, ...(row.hero || {}) },
    announcement: { ...INITIAL_SETTINGS.announcement, ...(row.announcement || {}) },
    contact: { ...INITIAL_SETTINGS.contact, ...(row.contact || {}) },
    marqueeItems:
      Array.isArray(row.marquee_items) && row.marquee_items.length > 0
        ? row.marquee_items
        : INITIAL_SETTINGS.marqueeItems,
  };
}

/* ----------------------------- Public Read Helpers ----------------------------- */

export async function fetchStoreSnapshot(): Promise<{
  products: Product[] | null;
  categories: string[] | null;
  settings: StoreSettings | null;
  orders: Order[] | null;
}> {
  if (!isSupabaseConfigured() || !supabase) {
    return { products: null, categories: null, settings: null, orders: null };
  }

  try {
    const [prodRes, catRes, setRes, ordRes] = await Promise.all([
      supabase.from("products").select("*").order("created_at", { ascending: false }),
      supabase.from("categories").select("name, sort_order").order("sort_order", { ascending: true }),
      supabase.from("store_settings").select("*").eq("id", "default").maybeSingle(),
      supabase.from("orders").select("*").order("created_at", { ascending: false }),
    ]);

    return {
      products: prodRes.data && prodRes.data.length > 0 ? prodRes.data.map(mapRowToProduct) : null,
      categories:
        catRes.data && catRes.data.length > 0
          ? ["All", ...catRes.data.map((c: any) => c.name).filter((n: string) => n !== "All")]
          : null,
      settings: setRes.data ? mapRowToSettings(setRes.data) : null,
      orders: ordRes.data ? ordRes.data.map(mapRowToOrder) : null,
    };
  } catch (err) {
    console.warn("Supabase fetchStoreSnapshot failed, using local fallback:", err);
    return { products: null, categories: null, settings: null, orders: null };
  }
}

/* ----------------------------- Server-Authorized Admin Mutations ----------------------------- */

async function callAdminStoreApi(action: string, payload: unknown): Promise<{ ok: boolean; message?: string }> {
  if (typeof window === "undefined") return { ok: false };
  try {
    const res = await fetch("/api/admin/store", {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action, payload }),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; message?: string };
    if (!res.ok) {
      return { ok: false, message: data.error || `Request failed (${res.status})` };
    }
    return { ok: true, message: data.message };
  } catch (err: any) {
    return { ok: false, message: err?.message || "Network error" };
  }
}

export type AdminApiResult = { ok: boolean; message?: string };

export async function upsertProductToSupabase(product: Product): Promise<AdminApiResult> {
  return callAdminStoreApi("upsertProduct", product);
}

export async function deleteProductFromSupabase(id: string): Promise<AdminApiResult> {
  return callAdminStoreApi("deleteProduct", { id });
}

export async function syncCategoriesToSupabase(categories: string[]): Promise<AdminApiResult> {
  return callAdminStoreApi("syncCategories", { categories });
}

export async function deleteCategoryFromSupabase(name: string): Promise<AdminApiResult> {
  return callAdminStoreApi("deleteCategory", { name });
}

export async function saveSettingsToSupabase(settings: StoreSettings): Promise<AdminApiResult> {
  return callAdminStoreApi("saveSettings", settings);
}

export async function updateOrderStatusInSupabase(
  orderId: string,
  status: Order["status"],
): Promise<AdminApiResult> {
  return callAdminStoreApi("updateOrderStatus", { orderId, status });
}

export async function insertOrderToSupabase(order: Order, userId?: string): Promise<void> {
  if (!isSupabaseConfigured() || !supabase) return;
  const { error } = await supabase.from("orders").insert({
    id: order.id,
    user_id: userId ?? null,
    customer_name: order.customerName,
    customer_email: order.email,
    customer_phone: order.phone,
    shipping_address: order.address,
    city: order.city,
    pincode: order.pincode,
    items: order.items,
    subtotal: order.subtotal,
    shipping: order.shipping,
    tax: order.tax,
    total: order.total,
    payment_method: order.paymentMethod,
    status: order.status,
    created_at: order.createdAt,
  });
  if (error) console.error("Supabase insertOrder error:", error.message);
}

export async function subscribeNewsletterInSupabase(email: string): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured() || !supabase) {
    return { ok: true };
  }
  const { error } = await supabase
    .from("newsletter_subscribers")
    .upsert({ email: email.trim().toLowerCase() }, { onConflict: "email" });
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function seedSupabaseFromDefaults(
  currentProducts: Product[] = INITIAL_PRODUCTS,
  currentCategories: string[] = INITIAL_CATEGORIES,
  currentSettings: StoreSettings = INITIAL_SETTINGS,
): Promise<{ ok: boolean; message: string }> {
  const res = await callAdminStoreApi("seedCatalog", {
    products: currentProducts,
    categories: currentCategories,
    settings: currentSettings,
  });
  return {
    ok: res.ok,
    message: res.message || (res.ok ? "Synced to Supabase." : "Sync failed — sign in to Admin Console first."),
  };
}
