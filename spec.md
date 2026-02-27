# Specification

## Summary
**Goal:** Enable customers to scan a table QR code and place orders from their mobile device via a dedicated customer ordering page.

**Planned changes:**
- Add a `placeOrder` backend function that accepts a table number and list of ordered items, storing the order with status 'new' and a timestamp
- Update `listMenuItems` to return all required fields (id, name, category, price, description, imageUrl, available) and filter to only available items
- Create a mobile-optimized standalone route `/order/:tableId` (no admin sidebar/layout) that shows the restaurant logo, name, table number, and full menu grouped by category
- Each menu item card displays image, name, description, price, and an Add button
- Include a sticky cart panel at the bottom with quantity +/- controls, item subtotals, and a "Place Order" button
- On successful order submission, show a confirmation screen with order summary and "Thank you" message
- Update the QR code generation on the Table Management page so each table's QR encodes the URL `/order/[tableNumber]` (e.g., `/order/01`)

**User-visible outcome:** Customers can scan a table's QR code on their mobile device, browse the menu, add items to a cart, and place an order that is saved to the backend — all without needing admin access or navigating any admin interface.
