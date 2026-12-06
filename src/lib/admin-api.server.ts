import {
  checkLoginRateLimit,
  clearAdminSessionCookie,
  clearFailedLogins,
  createAdminSessionCookie,
  getClientIp,
  recordFailedLogin,
  verifyAdminCredentials,
  verifyAdminSessionFromRequest,
} from "./admin-auth.server";
import { getSupabaseAdmin, isSupabaseConfigured } from "./supabase";
import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
  type Order,
  type Product,
  type StoreSettings,
} from "./store";

function jsonResponse(body: unknown, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store, no-cache, must-revalidate",
      ...(extraHeaders || {}),
    },
  });
}

function mapProductToRow(p: Product): Record<string, any> {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    department: p.department ?? null,
    sub_category: p.subCategory ?? null,
    price: p.price,
    original_price: p.originalPrice ?? null,
    note: p.note ?? "",
    description: p.description ?? "",
    img: p.img ?? "",
    images: p.images ?? [],
    color_images: p.colorImages ?? {},
    details: p.details ?? [],
    sizes: p.sizes ?? [],
    variants: p.variants ?? [],
    colors: p.colors ?? [],
    in_stock: p.inStock,
    stock_count: p.stockCount,
    is_featured: Boolean(p.isFeatured),
    is_new_arrival: Boolean(p.isNewArrival),
    badge: p.badge ?? null,
    updated_at: new Date().toISOString(),
  };
}

export async function handleAdminApiRequest(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // 1. Session check
  if (pathname === "/api/admin/session" && request.method === "GET") {
    const session = verifyAdminSessionFromRequest(request);
    if (!session.authenticated) {
      return jsonResponse({ authenticated: false }, 401);
    }
    return jsonResponse({
      authenticated: true,
      email: session.email,
      expiresAt: session.expiresAt,
    });
  }

  // 2. Login with rate limiting & HttpOnly cookie
  if (pathname === "/api/admin/login" && request.method === "POST") {
    const ip = getClientIp(request);
    const limit = checkLoginRateLimit(ip);
    if (!limit.allowed) {
      return jsonResponse(
        {
          error: `Too many failed login attempts. Try again in ${Math.ceil((limit.retryAfterSeconds || 900) / 60)} minutes.`,
        },
        429,
        { "retry-after": String(limit.retryAfterSeconds || 900) },
      );
    }

    let payload: { email?: string; password?: string } = {};
    try {
      payload = (await request.json()) as { email?: string; password?: string };
    } catch {
      return jsonResponse({ error: "Invalid request body." }, 400);
    }

    const email = (payload.email || "").trim();
    const password = payload.password || "";

    if (!email || !password) {
      return jsonResponse({ error: "Email and password are required." }, 400);
    }

    if (!verifyAdminCredentials(email, password)) {
      const fail = recordFailedLogin(ip);
      if (fail.locked) {
        return jsonResponse(
          {
            error: "Too many failed login attempts. Account temporarily locked for 15 minutes.",
          },
          429,
          { "retry-after": String(fail.retryAfterSeconds || 900) },
        );
      }
      return jsonResponse(
        { error: `Invalid credentials. ${fail.remainingAttempts} attempt(s) remaining.` },
        401,
      );
    }

    const cookieHeader = createAdminSessionCookie(email, request);
    if (!cookieHeader) {
      return jsonResponse(
        { error: "Server misconfiguration: ADMIN_SESSION_SECRET is not configured." },
        500,
      );
    }

    clearFailedLogins(ip);
    return jsonResponse(
      { authenticated: true, email: email.toLowerCase() },
      200,
      { "set-cookie": cookieHeader },
    );
  }

  // 3. Logout
  if (pathname === "/api/admin/logout" && request.method === "POST") {
    return jsonResponse(
      { authenticated: false },
      200,
      { "set-cookie": clearAdminSessionCookie(request) },
    );
  }

  // 4. Protected Admin Store Mutations (always require valid HttpOnly session cookie)
  if (pathname === "/api/admin/store" && request.method === "POST") {
    const session = verifyAdminSessionFromRequest(request);
    if (!session.authenticated) {
      return jsonResponse({ error: "Unauthorized: valid admin session required." }, 401);
    }

    if (!isSupabaseConfigured()) {
      return jsonResponse({ ok: true, mode: "local" });
    }

    const adminClient = getSupabaseAdmin();
    if (!adminClient) {
      return jsonResponse({ error: "Supabase admin client unavailable." }, 500);
    }

    let body: { action?: string; payload?: any } = {};
    try {
      body = (await request.json()) as { action?: string; payload?: any };
    } catch {
      return jsonResponse({ error: "Invalid JSON payload." }, 400);
    }

    const { action, payload } = body;

    switch (action) {
      case "upsertProduct": {
        const product = payload as Product;
        const { error } = await adminClient
          .from("products")
          .upsert(mapProductToRow(product), { onConflict: "id" });
        if (error) return jsonResponse({ error: error.message }, 400);
        return jsonResponse({ ok: true });
      }
      case "deleteProduct": {
        const id = String(payload?.id || "");
        const { error } = await adminClient.from("products").delete().eq("id", id);
        if (error) return jsonResponse({ error: error.message }, 400);
        return jsonResponse({ ok: true });
      }
      case "syncCategories": {
        const categories = Array.isArray(payload?.categories) ? (payload.categories as string[]) : [];
        const clean = categories.filter((c) => c !== "All");
        const rows = clean.map((name, idx) => ({ name, sort_order: idx + 1 }));
        if (rows.length > 0) {
          const { error } = await adminClient.from("categories").upsert(rows, { onConflict: "name" });
          if (error) return jsonResponse({ error: error.message }, 400);
        }
        return jsonResponse({ ok: true });
      }
      case "deleteCategory": {
        const name = String(payload?.name || "");
        const { error } = await adminClient.from("categories").delete().eq("name", name);
        if (error) return jsonResponse({ error: error.message }, 400);
        return jsonResponse({ ok: true });
      }
      case "saveSettings": {
        const settings = payload as StoreSettings;
        const { error } = await adminClient.from("store_settings").upsert(
          {
            id: "default",
            brand_name: settings.brandName,
            brand_tagline: settings.brandTagline,
            hero: settings.hero,
            announcement: settings.announcement,
            contact: settings.contact,
            marquee_items: settings.marqueeItems,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "id" },
        );
        if (error) return jsonResponse({ error: error.message }, 400);
        return jsonResponse({ ok: true });
      }
      case "updateOrderStatus": {
        const orderId = String(payload?.orderId || "");
        const status = payload?.status as Order["status"];
        const { error } = await adminClient
          .from("orders")
          .update({ status, updated_at: new Date().toISOString() })
          .eq("id", orderId);
        if (error) return jsonResponse({ error: error.message }, 400);
        return jsonResponse({ ok: true });
      }
      case "seedCatalog": {
        const productsToSeed = (payload?.products as Product[]) || INITIAL_PRODUCTS;
        const categoriesToSeed = (payload?.categories as string[]) || INITIAL_CATEGORIES;
        const settingsToSeed = (payload?.settings as StoreSettings) || INITIAL_SETTINGS;

        const rows = productsToSeed.map(mapProductToRow);
        const { error: prodErr } = await adminClient
          .from("products")
          .upsert(rows, { onConflict: "id" });
        if (prodErr) return jsonResponse({ error: prodErr.message }, 400);

        const cleanCats = categoriesToSeed.filter((c) => c !== "All");
        if (cleanCats.length > 0) {
          const catRows = cleanCats.map((name, idx) => ({ name, sort_order: idx + 1 }));
          await adminClient.from("categories").upsert(catRows, { onConflict: "name" });
        }

        await adminClient.from("store_settings").upsert(
          {
            id: "default",
            brand_name: settingsToSeed.brandName,
            brand_tagline: settingsToSeed.brandTagline,
            hero: settingsToSeed.hero,
            announcement: settingsToSeed.announcement,
            contact: settingsToSeed.contact,
            marquee_items: settingsToSeed.marqueeItems,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "id" },
        );

        return jsonResponse({
          ok: true,
          message: `Synced ${rows.length} products, categories, and store settings to Supabase.`,
        });
      }
      default:
        return jsonResponse({ error: "Unknown admin action." }, 400);
    }
  }

  return jsonResponse({ error: "Not found" }, 404);
}
