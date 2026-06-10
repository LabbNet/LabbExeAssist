/* ============================================================================
 * LabbExeAssist — Application
 * Renders the knowledge base, handles navigation and global search.
 * Pure vanilla JS, no dependencies, no build step.
 * ========================================================================== */
(function () {
  "use strict";

  const KB = window.KB;
  const content = document.getElementById("content");
  const navList = document.getElementById("navList");
  const searchInput = document.getElementById("globalSearch");

  let currentSection = "dashboard";
  let query = "";

  /* ----------------------------- helpers --------------------------------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function statusBadge(status) {
    const map = { active: "green", pending: "amber", inactive: "red" };
    const cls = map[status] || "gray";
    return `<span class="badge ${cls}">${esc(status || "n/a")}</span>`;
  }

  function ownerBadge(owner) {
    const exec = KB.META.executives.find((e) => e.name === owner);
    if (!exec) return owner ? `<span class="badge gray">${esc(owner)}</span>` : "";
    return `<span class="badge blue">${esc(exec.initials)} · ${esc(exec.name)}</span>`;
  }

  function money(amount, currency) {
    if (amount == null || amount === "") return "—";
    const num = Number(amount);
    if (isNaN(num)) return esc(amount);
    try {
      return new Intl.NumberFormat("en-US", { style: "currency", currency: currency || "USD" }).format(num);
    } catch (e) {
      return (currency || "USD") + " " + num.toFixed(2);
    }
  }

  function tags(arr) {
    if (!arr || !arr.length) return "";
    return `<div class="tag-row">${arr.map((t) => `<span class="badge gray">${esc(t)}</span>`).join("")}</div>`;
  }

  // Returns true if any string value in the record matches the query.
  function matches(record, q) {
    if (!q) return true;
    const haystack = JSON.stringify(record).toLowerCase();
    return q.toLowerCase().split(/\s+/).every((term) => haystack.indexOf(term) !== -1);
  }

  function filterList(list) {
    return list.filter((r) => matches(r, query));
  }

  function emptyState(label) {
    return `<div class="empty">No ${esc(label)} match "${esc(query)}".</div>`;
  }

  /* ----------------------------- sections -------------------------------- */
  function renderDashboard() {
    const counts = {
      products: KB.PRODUCTS.length,
      pricing: KB.PRICING.length,
      vendors: KB.VENDORS.length,
      clients: KB.CLIENTS.length,
      tech: KB.TECH.length
    };
    const stat = (section, label, num) =>
      `<div class="stat" data-go="${section}"><div class="num">${num}</div><div class="label">${label}</div></div>`;

    const activeClients = KB.CLIENTS.filter((c) => c.status === "active");
    const activeProducts = KB.PRODUCTS.filter((p) => p.status === "active");

    return `
      <div class="section-head">
        <h2>Executive Dashboard</h2>
        <p>Shared knowledge base for ${KB.META.executives.map((e) => esc(e.name)).join(" &amp; ")}.</p>
      </div>
      <div class="stats">
        ${stat("products", "Products", counts.products)}
        ${stat("pricing", "Pricing entries", counts.pricing)}
        ${stat("vendors", "Vendors", counts.vendors)}
        ${stat("clients", "Clients", counts.clients)}
        ${stat("tech", "Technologies", counts.tech)}
      </div>
      <div class="dash-section">
        <h3>Active Products</h3>
        <div class="grid">
          ${activeProducts.length ? activeProducts.map(productCard).join("") : `<div class="empty">No active products yet.</div>`}
        </div>
      </div>
      <div class="dash-section">
        <h3>Active Clients</h3>
        <div class="grid">
          ${activeClients.length ? activeClients.map(clientCard).join("") : `<div class="empty">No active clients yet.</div>`}
        </div>
      </div>
    `;
  }

  function productCard(p) {
    return `
      <div class="card">
        <h3>${esc(p.name)} ${statusBadge(p.status)}</h3>
        <div class="sub">${esc(p.category)} · ${esc(p.sku || "no SKU")}</div>
        <div class="desc">${esc(p.description)}</div>
        <dl>
          <dt>Owner</dt><dd>${ownerBadge(p.owner)}</dd>
        </dl>
        ${tags(p.relatedTech)}
      </div>`;
  }

  function clientCard(c) {
    return `
      <div class="card">
        <h3>${esc(c.name)} ${statusBadge(c.status)}</h3>
        <div class="sub">${esc(c.industry)}${c.sinceYear ? " · since " + esc(c.sinceYear) : ""}</div>
        <dl>
          <dt>Contact</dt><dd>${esc(c.contactName || "—")}</dd>
          <dt>Email</dt><dd>${esc(c.contactEmail || "—")}</dd>
          <dt>Owner</dt><dd>${ownerBadge(c.owner)}</dd>
        </dl>
        ${tags(c.products)}
      </div>`;
  }

  function renderProducts() {
    const list = filterList(KB.PRODUCTS);
    return `
      <div class="section-head"><h2>Products</h2><p>Catalog of products and services.</p></div>
      <div class="grid">${list.length ? list.map(productCard).join("") : emptyState("products")}</div>`;
  }

  function renderPricing() {
    const list = filterList(KB.PRICING);
    if (!list.length) {
      return `<div class="section-head"><h2>Pricing</h2></div>${emptyState("pricing entries")}`;
    }
    const rows = list.map((p) => `
      <tr>
        <td>${esc(p.product)}</td>
        <td>${esc(p.plan)}</td>
        <td class="price">${money(p.price, p.currency)}</td>
        <td>${esc(p.billing)}</td>
        <td>${esc(p.margin || "—")}</td>
        <td class="muted">${esc(p.notes || "")}</td>
      </tr>`).join("");
    return `
      <div class="section-head"><h2>Pricing</h2><p>Plans, list prices, billing terms and margins.</p></div>
      <div class="table-wrap"><table>
        <thead><tr><th>Product</th><th>Plan</th><th>Price</th><th>Billing</th><th>Margin</th><th>Notes</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>`;
  }

  function renderVendors() {
    const list = filterList(KB.VENDORS);
    const cards = list.map((v) => `
      <div class="card">
        <h3>${esc(v.name)} ${statusBadge(v.status)}</h3>
        <div class="sub">${esc(v.category)}</div>
        <dl>
          <dt>Contact</dt><dd>${esc(v.contactName || "—")}</dd>
          <dt>Email</dt><dd>${esc(v.contactEmail || "—")}</dd>
          <dt>Phone</dt><dd>${esc(v.contactPhone || "—")}</dd>
          <dt>Renewal</dt><dd>${esc(v.contractRenewal || "—")}</dd>
          <dt>Owner</dt><dd>${ownerBadge(v.owner)}</dd>
        </dl>
        ${tags(v.supplies)}
      </div>`).join("");
    return `
      <div class="section-head"><h2>Vendors</h2><p>Suppliers, partners and service providers.</p></div>
      <div class="grid">${list.length ? cards : emptyState("vendors")}</div>`;
  }

  function renderClients() {
    const list = filterList(KB.CLIENTS);
    return `
      <div class="section-head"><h2>Clients</h2><p>Customer accounts and key relationships.</p></div>
      <div class="grid">${list.length ? list.map(clientCard).join("") : emptyState("clients")}</div>`;
  }

  function renderTech() {
    const list = filterList(KB.TECH);
    const cards = list.map((t) => `
      <div class="card">
        <h3>${esc(t.name)} ${statusBadge(t.status)}</h3>
        <div class="sub">${esc(t.category)}${t.vendor ? " · " + esc(t.vendor) : ""}</div>
        <div class="desc">${esc(t.purpose)}</div>
        <dl>
          <dt>Owner</dt><dd>${ownerBadge(t.owner)}</dd>
        </dl>
        ${t.notes ? `<p class="muted small" style="margin-top:8px">${esc(t.notes)}</p>` : ""}
      </div>`).join("");
    return `
      <div class="section-head"><h2>Tech</h2><p>Internal technology stack, platforms and tools.</p></div>
      <div class="grid">${list.length ? cards : emptyState("technologies")}</div>`;
  }

  const RENDERERS = {
    dashboard: renderDashboard,
    products: renderProducts,
    pricing: renderPricing,
    vendors: renderVendors,
    clients: renderClients,
    tech: renderTech
  };

  /* ----------------------------- wiring ---------------------------------- */
  function render() {
    content.innerHTML = (RENDERERS[currentSection] || renderDashboard)();
    // dashboard stat cards navigate to their section
    content.querySelectorAll("[data-go]").forEach((el) => {
      el.addEventListener("click", () => setSection(el.getAttribute("data-go")));
    });
  }

  function setSection(section) {
    currentSection = section;
    navList.querySelectorAll("li").forEach((li) => {
      li.classList.toggle("active", li.getAttribute("data-section") === section);
    });
    render();
  }

  function renderExecBadges() {
    document.getElementById("execBadges").innerHTML = KB.META.executives.map((e) => `
      <div class="exec-badge">
        <div class="exec-avatar" style="background:${esc(e.color)}">${esc(e.initials)}</div>
        <div><div class="exec-name">${esc(e.name)}</div><div class="exec-role">${esc(e.role)}</div></div>
      </div>`).join("");
  }

  navList.addEventListener("click", (e) => {
    const li = e.target.closest("li[data-section]");
    if (li) setSection(li.getAttribute("data-section"));
  });

  searchInput.addEventListener("input", (e) => {
    query = e.target.value.trim();
    // searching jumps out of the dashboard into the most relevant section if on dashboard
    if (query && currentSection === "dashboard") setSection("products");
    else render();
  });

  /* ----------------------------- init ------------------------------------ */
  document.getElementById("lastUpdated").textContent = KB.META.lastUpdated;
  renderExecBadges();
  render();
})();
