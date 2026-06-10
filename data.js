/* ============================================================================
 * LabbExeAssist — Knowledge Base Data
 * ----------------------------------------------------------------------------
 * This is the single source of truth for the Executive Knowledge Base shared
 * between James Ramsey (President) and Jeff Konecke (Executive VP).
 *
 * HOW TO EDIT
 *  - Each section below is a plain list of records. Copy an existing entry,
 *    change the values, and save. No build step or tools required.
 *  - Keep the `status` values to one of: "active", "pending", "inactive".
 *  - The `owner` field should be an exec name so it shows in the right column.
 *  - Replace every PLACEHOLDER value with real data as it becomes available.
 *  - Bump META.lastUpdated whenever you make changes.
 * ========================================================================== */

const META = {
  lastUpdated: "2026-06-10",
  executives: [
    { name: "James Ramsey",   role: "President",     initials: "JR", color: "#4c8bf5" },
    { name: "Jeff Konecke",   role: "Executive VP",  initials: "JK", color: "#7b5cf5" }
  ]
};

/* ----------------------------------- PRODUCTS ----------------------------- */
const PRODUCTS = [
  {
    name: "PLACEHOLDER — Product One",
    category: "PLACEHOLDER category (e.g. Software / Service / Hardware)",
    sku: "SKU-0001",
    status: "active",
    owner: "James Ramsey",
    description: "PLACEHOLDER — short description of what this product is and who it's for.",
    relatedTech: ["PLACEHOLDER tech"],
    notes: "PLACEHOLDER — any internal notes."
  },
  {
    name: "PLACEHOLDER — Product Two",
    category: "PLACEHOLDER category",
    sku: "SKU-0002",
    status: "pending",
    owner: "Jeff Konecke",
    description: "PLACEHOLDER — short description.",
    relatedTech: [],
    notes: ""
  }
];

/* ----------------------------------- PRICING ------------------------------ */
/* Tie each pricing record to a product name above where it makes sense. */
const PRICING = [
  {
    product: "PLACEHOLDER — Product One",
    plan: "Standard",
    price: 0,
    currency: "USD",
    billing: "monthly",      // monthly | annual | one-time | usage
    margin: "PLACEHOLDER %",
    notes: "PLACEHOLDER — list price / discount rules / contract terms."
  },
  {
    product: "PLACEHOLDER — Product One",
    plan: "Enterprise",
    price: 0,
    currency: "USD",
    billing: "annual",
    margin: "PLACEHOLDER %",
    notes: "PLACEHOLDER — volume pricing details."
  }
];

/* ----------------------------------- VENDORS ------------------------------ */
const VENDORS = [
  {
    name: "PLACEHOLDER — Vendor One",
    category: "PLACEHOLDER (e.g. Supplier / SaaS / Manufacturer)",
    status: "active",
    owner: "Jeff Konecke",
    contactName: "PLACEHOLDER contact",
    contactEmail: "PLACEHOLDER@example.com",
    contactPhone: "PLACEHOLDER",
    supplies: ["PLACEHOLDER — what they provide"],
    contractRenewal: "PLACEHOLDER date",
    notes: "PLACEHOLDER — relationship notes, account number, etc."
  }
];

/* ----------------------------------- CLIENTS ------------------------------ */
const CLIENTS = [
  {
    name: "PLACEHOLDER — Client One",
    industry: "PLACEHOLDER industry",
    status: "active",
    owner: "James Ramsey",
    contactName: "PLACEHOLDER contact",
    contactEmail: "PLACEHOLDER@example.com",
    contactPhone: "PLACEHOLDER",
    products: ["PLACEHOLDER — products/services they buy"],
    sinceYear: "PLACEHOLDER",
    notes: "PLACEHOLDER — account history, renewal, key relationship notes."
  }
];

/* ------------------------------------- TECH ------------------------------- */
/* Internal technology stack, platforms, tools, and infrastructure. */
const TECH = [
  {
    name: "PLACEHOLDER — Technology One",
    category: "PLACEHOLDER (e.g. Infrastructure / Platform / Tool / Language)",
    status: "active",
    owner: "Jeff Konecke",
    purpose: "PLACEHOLDER — what it's used for.",
    vendor: "PLACEHOLDER vendor (optional)",
    notes: "PLACEHOLDER — version, license, environment, etc."
  }
];

/* Exposed for app.js */
window.KB = { META, PRODUCTS, PRICING, VENDORS, CLIENTS, TECH };
