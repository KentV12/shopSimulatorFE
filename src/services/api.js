/**
 * Centralized API client for shopSimulatorBE (proxied to http://localhost:8080 via package.json).
 *
 * Update endpoint paths or payload shapes here as the Spring Boot controllers evolve.
 */

const TOKEN_STORAGE_KEY = "shop_simulator_jwt";

export function getStoredToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY) || "";
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request(path, { method = "GET", body, token, responseType = "json" } = {}) {
  const headers = {};

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const authToken = token ?? getStoredToken();
  if (authToken) {
    headers["Authorization"] = `Bearer ${authToken}`;
  }

  let response;
  try {
    response = await fetch(path, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (networkError) {
    throw new ApiError("Unable to reach the backend server. Is Spring Boot running on port 8080?", 0);
  }

  // Spring Security's default formLogin redirects unauthenticated API requests to /login (HTML).
  const contentType = response.headers.get("content-type") || "";
  if (response.redirected && response.url.includes("/login")) {
    throw new ApiError("Your session has expired or is unauthorized. Please sign in again.", 401);
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new ApiError("Invalid credentials or unauthorized request.", response.status);
    }
    const errorText = await response.text().catch(() => "");
    throw new ApiError(errorText || `Request failed with status ${response.status}`, response.status);
  }

  if (responseType === "void") {
    return null;
  }

  if (responseType === "text") {
    const text = await response.text();
    if (contentType.includes("text/html")) {
      throw new ApiError("Unexpected HTML response from server. Please check authentication.", 401);
    }
    return text;
  }

  const rawText = await response.text();
  if (!rawText) {
    return null;
  }

  if (contentType.includes("text/html")) {
    throw new ApiError("Unexpected HTML response from server. Please check authentication.", 401);
  }

  try {
    return JSON.parse(rawText);
  } catch {
    return rawText;
  }
}

/**
 * CustomerController endpoints
 */
export const authApi = {
  // POST /authenticate -> returns raw JWT string
  login: ({ username, password }) =>
    request("/authenticate", {
      method: "POST",
      body: { username, password },
      token: "",
      responseType: "text",
    }),

  // POST /register -> creates a ROLE_USER Customer
  register: ({ username, password }) =>
    request("/register", {
      method: "POST",
      body: { username, password },
      token: "",
      responseType: "void",
    }),

  // POST /account -> verifies JWT for ROLE_USER / ROLE_ADMIN
  verifyAccount: (token) =>
    request("/account", {
      method: "POST",
      token,
      responseType: "void",
    }),
};

/**
 * ProductController endpoints
 */
export const productApi = {
  // GET /products -> returns List<Product> ({ name, price, category, imageLink })
  getAll: () =>
    request("/products", {
      method: "GET",
      responseType: "json",
    }),
};

/**
 * UserCartController endpoints
 */
export const cartApi = {
  // POST /addCart -> persists { username, item }
  addItem: ({ username, item }) =>
    request("/addCart", {
      method: "POST",
      body: { username, item },
      responseType: "void",
    }),
};

/**
 * PurchaseController endpoints
 */
export const purchaseApi = {
  // POST /purchase/add -> submits { username, price }
  checkout: ({ username, price }) =>
    request("/purchase/add", {
      method: "POST",
      body: { username, price },
      responseType: "void",
    }),

  // POST /purchase/history -> returns List<Purchase> ({ id, username, price })
  getHistory: (username) =>
    request("/purchase/history", {
      method: "POST",
      body: { username },
      responseType: "json",
    }),
};
