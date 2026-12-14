# TownBite - Restaurant QR Code Ordering System (Demo)

TownBite is a **complete, working, mobile-first demo website** for a restaurant QR code ordering system. It is built to show restaurant owners how QR ordering can work in their business.

**No backend. No API keys. No login.**  
All demo data is stored in the browser using **LocalStorage** (browser-local demo storage).

## What this demo includes

### Customer (scan QR / open table link)
- Restaurant branding (The Food House, My Town)
- Table number from QR/link (`#/order/t1` etc.)
- Category-based menu with food images
- Veg/Non-Veg labels, prices in INR (₹)
- Add to cart, quantity +/-, cart summary
- Special instructions + customer name
- Place order → confirmation + live order tracking screen

### QR Code system
- QR codes for Table 1–5 (and you can add more)
- Each QR opens the correct table menu
- **Download QR** as PNG
- QR links use the **actual deployed website URL** (works after Netlify/GitHub Pages deploy)

### Admin dashboard
- Overview stats + sales analytics chart (Recharts)
- Orders management (view details, update status)
- Menu management (add/edit/delete, image URL or upload, price, availability)
- Categories management
- Tables & QR codes management
- Customers list (from demo orders)
- Settings + **Reset Demo Data**

### Kitchen display
- Live board: New / Preparing / Ready / Completed
- One-tap status updates
- Clear new-order highlighting

## Important demo note (LocalStorage)
This is a static demo. Orders and changes are saved **only in the current browser/device** using LocalStorage.  
They **do not sync** across different phones or devices.  
The project structure is kept clean so a real backend (database/auth/realtime) can be added later.

## Tech stack
- React.js + Vite
- Tailwind CSS
- Lucide Icons
- Recharts
- react-qr-code
- React Router (HashRouter for static hosting compatibility)
- LocalStorage for demo persistence

## Project structure
```text
src/
  components/      # Reusable UI (Modal, StatusBadge)
  context/         # StoreContext (LocalStorage-backed demo store)
  data/            # Seed/demo data
  pages/           # Landing, Kitchen, Admin pages, Customer pages
  utils/           # Storage/helpers
```

## Run locally
```bash
npm install
npm run dev
```
Then open the local URL shown in the terminal.

## Build
```bash
npm run build
npm run preview
```

## Deploy to Netlify (easy for client demo)
1. Push this project to GitHub.
2. In Netlify: **Add new site** → **Import from Git**.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy. Your QR codes will automatically use the deployed Netlify URL.

(Also works with drag-and-drop: run `npm run build` and drop the `dist` folder into Netlify.)

## Deploy to GitHub Pages
This repo includes a GitHub Actions workflow: `.github/workflows/deploy.yml`.

1. Push to GitHub (default branch: `main`).
2. In GitHub repo: **Settings → Pages → Source: GitHub Actions**.
3. The workflow will build and deploy automatically.
4. Your site will be available at your GitHub Pages URL.

### Vite base path note
`vite.config.js` uses `base: './'` which works well for static hosting and GitHub Pages.  
If you prefer an absolute base for a project page, set:
```js
base: '/YOUR-REPO-NAME/'
```

## Demo routes
- `/#/` — Landing page (Customer/Admin/Kitchen demo buttons)
- `/#/order/t1` — Customer menu for Table 1
- `/#/admin` — Admin dashboard
- `/#/kitchen` — Kitchen display

## Customizing for a real restaurant
- Update restaurant info in **Admin → Settings**
- Edit menu items/categories in the admin panel
- Add tables and download QR codes from **Admin → Tables & QR Codes**
- Replace demo images/prices with real ones

## License
Demo project. Use and adapt for your client demos.
