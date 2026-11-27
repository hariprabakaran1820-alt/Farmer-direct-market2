# Farmer Direct Market — Quantum Minds

A beginner-friendly HTML, CSS and JavaScript student project with:
- Vegetable and fruit catalogue (sample prices)
- Search and category filters
- Shopping cart with quantity controls
- Delivery address and checkout form
- Delivery fee and bill calculation
- Order ID and customer order tracking
- 10-minute preparation target countdown
- Admin dashboard to update order statuses
- Price comparison calculator
- Browser localStorage persistence

## Run locally
1. Download and extract the ZIP.
2. Open `index.html` in Chrome, Edge or Firefox.
3. Add products to cart and place a test order.
4. Copy the generated order ID into Track Order.
5. Use the Admin section to change the order status.

## Publish with GitHub Pages
1. Open your GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Commit the files to the `main` branch.
4. Open **Settings → Pages**.
5. Under Build and deployment, select **Deploy from a branch**.
6. Choose branch **main** and folder **/(root)**, then Save.
7. Wait for GitHub Pages to publish and open the website URL.

## Important demo limitations
This is a front-end demonstration. Orders and admin updates are saved in the browser's localStorage, so they are not shared between different customers or devices. The admin dashboard is not password protected. Do not use it to collect real customer data or accept real payments.

A real production service needs a secure backend/database, admin authentication, server-side order creation, a notification provider, and a delivery-person app/device that shares GPS location with customer consent. GitHub Pages alone cannot provide secure multi-user order storage or live GPS tracking.

The 10-minute timer is a preparation target measured from order placement in this demo. It is not a guarantee that the order will be ready or delivered within 10 minutes.

## Customise
- Edit product names, emojis, prices and reference market prices in `script.js`.
- Update delivery fees in the `delivery-option` selector in `index.html`.
- Add a real WhatsApp order number only after you have one; this demo currently does not send WhatsApp messages.
