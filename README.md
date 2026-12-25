# PwC Beverage Portal (`pwcstock.aayush.com.au`)

[![Live Application](https://img.shields.io/badge/Live_App-pwcstock.aayush.com.au-22C55E?style=for-the-badge)](https://pwcstock.aayush.com.au)
[![Part of](https://img.shields.io/badge/Ecosystem-AAYUSH__ACHARYA__OS-adc6ff?style=for-the-badge)](https://aayush.com.au)
[![License: Proprietary](https://img.shields.io/badge/License-All_Rights_Reserved-red?style=for-the-badge)](LICENSE)

Inventory, stocktake, and consumption management portal built for the **PwC Sydney** beverage operations team. Streamlines the end-to-end beverage lifecycle — from supplier ordering and stock audits to function consumption tracking and monthly Excel reporting.

---

## Key Features

- **Role-Protected Access** — Restricted team authentication backed by Supabase.
- **Live Operations Dashboard** — Real-time metrics for total SKUs, stock status (In Stock, Low Stock, Out of Stock), and category visualizations via **Chart.js**.
- **Physical Stocktake Mode** — Dedicated audit workflow for updating on-hand stock counts.
- **Event Consumption Tracking** — Logs usage across function tiers (Luxe, Client, Staff) and automatically calculates net consumption from opening/closing counts.
- **Automated Supplier Ordering** — Converts unit requirements into carton quantities and generates ready-to-send supplier order email previews.
- **Reporting & Exports** — One-click **Excel (`.xlsx`)** exports via SheetJS and printable end-of-month summaries.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Semantic HTML5, responsive CSS3 (custom properties), Vanilla JavaScript (ES6+) |
| Backend & Auth | [Supabase](https://supabase.com/) (PostgreSQL + Auth) |
| Data Visualization | [Chart.js](https://www.chartjs.org/) |
| Spreadsheet Export | [SheetJS (XLSX)](https://sheetjs.com/) |
| Hosting | GitHub Pages (`CNAME` → `pwcstock.aayush.com.au`) |

---

## Repository Structure

```text
pwc_bev/
├── index.html      # Single-page portal UI
├── style.css       # Responsive layout & theme tokens
├── app.js          # Core inventory, Supabase integration, ordering & exports
├── showcase.js     # Showcase / demo mode logic
├── images/         # UI & product assets
├── favicon.png     # Browser tab icon
├── CNAME           # Custom domain → pwcstock.aayush.com.au
└── LICENSE         # All Rights Reserved
```

---

## Setup & Deployment

1. Clone the repository:
   ```bash
   git clone https://github.com/hi-its-aayush/pwc_bev.git
   ```
2. Configure your Supabase project URL and anon key in `app.js`.
3. Push to `main` to deploy automatically via GitHub Pages.

---

## License

**All Rights Reserved.** Built for PwC Sydney internal beverage operations. See [LICENSE](LICENSE) for details.

## Contact

**Aayush Acharya** · [aayush.com.au](https://aayush.com.au) · `aayush.acharya@outlook.com.au`
