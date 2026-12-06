/**
 * Frontend catalog metadata and high-resolution local product images.
 *
 * - BACKEND_PRODUCT_OVERRIDES upgrades the placeholder names, categories, and low-res URLs
 *   currently returned by shopSimulatorBE's ProductController without requiring backend edits.
 *   Remove or trim this map once the backend database/catalog is updated.
 * - mockProducts provides a full 8-item demo catalog when previewing without the backend running.
 */

const PUBLIC_URL = process.env.PUBLIC_URL || "";

const productImage = (filename) => `${PUBLIC_URL}/images/products/${filename}`;

export const BACKEND_PRODUCT_OVERRIDES = {
  "potato chips": {
    name: "Kettle-Cooked Sea Salt Chips",
    category: "Snacks & Treats",
    subtitle: "Crisp small-batch golden kettle chips",
    imageLink: productImage("kettle-chips.jpg"),
  },
  chocolate: {
    name: "Belgian 70% Dark Chocolate Bar",
    category: "Snacks & Treats",
    subtitle: "Smooth single-origin dark cocoa",
    imageLink: productImage("dark-chocolate.jpg"),
  },
  cheese: {
    name: "Aged Sharp Cheddar Cheese",
    category: "Dairy & Refrigerated",
    subtitle: "12-month aged farmhouse block",
    imageLink: productImage("aged-cheddar.jpg"),
  },
  yogurt: {
    name: "Organic Vanilla Greek Yogurt",
    category: "Dairy & Refrigerated",
    subtitle: "Thick strained yogurt with vanilla bean",
    imageLink: productImage("greek-yogurt.jpg"),
  },
  butter: {
    name: "Grass-Fed Cultured Butter",
    category: "Dairy & Refrigerated",
    subtitle: "Rich European-style salted butter",
    imageLink: productImage("cultured-butter.jpg"),
  },
};

export function enhanceBackendProduct(product) {
  if (!product) return product;
  const key = (product.name || "").trim().toLowerCase();
  const override = BACKEND_PRODUCT_OVERRIDES[key];

  if (!override) {
    return product;
  }

  return {
    ...product,
    backendName: product.name,
    name: override.name,
    category: override.category,
    subtitle: override.subtitle,
    imageLink: override.imageLink,
  };
}

const mockProducts = [
  {
    name: "Kettle-Cooked Sea Salt Chips",
    price: 3.49,
    category: "Snacks & Treats",
    subtitle: "Crisp small-batch golden kettle chips",
    imageLink: productImage("kettle-chips.jpg"),
  },
  {
    name: "Belgian 70% Dark Chocolate Bar",
    price: 4.99,
    category: "Snacks & Treats",
    subtitle: "Smooth single-origin dark cocoa",
    imageLink: productImage("dark-chocolate.jpg"),
  },
  {
    name: "Aged Sharp Cheddar Cheese",
    price: 6.49,
    category: "Dairy & Refrigerated",
    subtitle: "12-month aged farmhouse block",
    imageLink: productImage("aged-cheddar.jpg"),
  },
  {
    name: "Organic Vanilla Greek Yogurt",
    price: 4.29,
    category: "Dairy & Refrigerated",
    subtitle: "Thick strained yogurt with vanilla bean",
    imageLink: productImage("greek-yogurt.jpg"),
  },
  {
    name: "Grass-Fed Cultured Butter",
    price: 5.49,
    category: "Dairy & Refrigerated",
    subtitle: "Rich European-style salted butter",
    imageLink: productImage("cultured-butter.jpg"),
  },
  {
    name: "Organic Honeycrisp Apples",
    price: 4.99,
    category: "Fresh Produce",
    subtitle: "Sweet & crisp orchard-picked apples (3 lb)",
    imageLink: productImage("honeycrisp-apples.jpg"),
  },
  {
    name: "Small-Batch Cold Brew Coffee",
    price: 5.29,
    category: "Beverages",
    subtitle: "18-hour steeped smooth dark roast",
    imageLink: productImage("cold-brew.jpg"),
  },
  {
    name: "Artisan Country Sourdough Loaf",
    price: 6.29,
    category: "Artisan Bakery",
    subtitle: "Naturally leavened hearth-baked boule",
    imageLink: productImage("sourdough-loaf.jpg"),
  },
];

export default mockProducts;
