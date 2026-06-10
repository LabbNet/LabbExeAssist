# LabbExeAssist

A shared **Executive Knowledge Base** for **James Ramsey** (President) and
**Jeff Konecke** (Executive VP). It is a single-page web app that organizes the
company's institutional knowledge into five areas:

- **Products** — catalog of products and services
- **Pricing** — plans, list prices, billing terms and margins
- **Vendors** — suppliers, partners and service providers
- **Clients** — customer accounts and key relationships
- **Tech** — internal technology stack, platforms and tools

A dashboard summarizes counts and highlights active products and clients, and a
global search box filters across every field in every section.

## Running it

No build step and no dependencies. Either:

- **Open directly** — double-click `index.html`, or
- **Serve locally** (recommended, avoids browser file restrictions):

  ```bash
  python3 -m http.server 8000
  # then open http://localhost:8000
  ```

## Editing the data

All content lives in **`data.js`** — the single source of truth. Each section
is a plain list of records; copy an existing entry, change the values, and save.
The app re-renders on reload. Conventions:

- `status` is one of `active`, `pending`, or `inactive` (drives the colored badge).
- `owner` should be an executive's name (`James Ramsey` or `Jeff Konecke`) so it
  is attributed in the UI.
- Replace every `PLACEHOLDER` value with real data as it becomes available.
- Bump `META.lastUpdated` after each change.

Executives themselves are defined in `META.executives` at the top of `data.js`.

## Files

| File | Purpose |
|------|---------|
| `index.html` | App shell and layout |
| `styles.css` | Styling |
| `app.js` | Rendering, navigation, search |
| `data.js` | **The knowledge base content — edit this** |

## Security note

This app contains commercially sensitive information (pricing, vendors,
clients). Keep the repository private and share access only with authorized
staff.
