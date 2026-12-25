# Salasar Enterprises – Frontend + Local Storage Demo

Static corporate website and browser-only admin prototype using HTML, CSS and vanilla JavaScript. No backend, Node.js, server.js, SQL, MySQL or database is included.

## Run locally
Extract the ZIP and open `frontend/index.html` in a browser. For the admin demo open `frontend/admin/login.html`.

## Demo login
- Email: `admin@salasar-demo.local`
- Password: `Demo@123`

## Admin features
- Add products with opening stock, unit price and low-stock threshold.
- Record purchase entries; saved purchases automatically increase the selected product's stock.
- Record sales entries; saved sales automatically decrease stock. Sales exceeding available stock are blocked.
- View current stock, low-stock warnings and stock movement history.
- Dashboard totals update from locally recorded transactions.
- Export purchase and sales records to CSV for opening in Excel.

## Important limitations
All records are stored in browser Local Storage on the current device/browser only. Data is not shared between employees or computers and can be erased by clearing browser site data. The demo login is not secure authentication. This is a prototype, not an official company system and not connected to Tally. Sample products, prices and records are fictional; confirm all product details and business workflows with Salasar Enterprises before operational use.
