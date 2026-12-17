# TESOT SCREEN 05 — checkout integration boundary

## Local prototype
The storefront is a local buyer preview, not a public URL or a real merchant storefront. It uses the merchant's original photo, reviewed title, description, price in UZS, and availability. Two local layout styles are available. No AI generation takes place.

The checkout draft stores quantity (1–99), preferred provider, and local review state in the existing IndexedDB record. It does not collect customer contact details, addresses, card details, or credentials. Quantity is a planning value, not a stock reservation. Out-of-stock products cannot enter checkout. The subtotal excludes delivery, taxes or fees not yet determined; it is not an amount due.

The exported JSON is a versioned local review, not a payment request or real order. All execution flags are false. No provider credentials, customer details, payment URL, order ID or transaction ID are issued.

## Future Click and Payme adapters — HOLD
- Merchant onboarding, signed agreements, account eligibility, and approved credentials must be confirmed separately for each provider. Use current official provider documentation when implementing.
- A server-side merchant/tenant service must validate current catalog price, quantity, inventory, delivery, taxes and fees, and generate a real order only after the customer explicitly submits it. Never accept the browser subtotal as authoritative.
- Keep credentials server-side. Use supported provider-specific interfaces, signatures/authentication and verified callback handling. Determine monetary units and currency from verified contracts, rather than guessing.
- Use idempotency, durable transaction state, verified callbacks, reconciliation, cancellation/refunds and audit events. Never mark an order paid solely from a client redirect.
- Obtain explicit customer authorization before payment. Collect only necessary customer data with consent and appropriate retention. No card data in the TESOT draft.
- Test on authorized provider test environments with documented responses and negative cases. No live payments in CI.
- Public landing publication needs merchant authentication, stable product identity, privacy/terms, moderation and deployment acceptance. None of these are implied by the preview.

Official starting points (not proof of API approval): https://docs.click.uz/ and https://developer.help.paycom.uz/. Verify exact current requirements before connecting.

## Acceptance
Local browser QA verifies original photo, product fields, unavailable state, quantity arithmetic, invalid quantity, local provider preference, export, recovery, accessibility and absence of external requests. Real orders, stock reservation, public publishing, shipping calculation, payment authorization and physical device acceptance remain HOLD.
