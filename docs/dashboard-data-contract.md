# TESOT SCREEN 06 — analytics data contract

The dashboard is a local planning tool. No sales, payment or advertising event sources are connected. Actual metrics are null (unknown), never filled with demo numbers or assumed zero. The 7/30-day selector is a saved preference, not a real data query.

Planning is derived from the reviewed product, confirmed campaign plan and reviewed checkout. Checkout subtotal is not revenue. Campaign budget is not ad spend. Scenario quantity is hypothetical and not an order or inventory reservation.

## Formula contract
- Unit gross profit = price - cost; null if cost is missing.
- Gross margin = unit gross profit / price * 100.
- Planned campaign budget = validated confirmed daily budget * duration.
- Units to cover advertising = ceiling(planned budget / positive unit gross profit); unavailable without a confirmed budget or positive gross profit.
- Scenario revenue = price * hypothetical quantity.
- Scenario gross profit = unit gross profit * hypothetical quantity.
- Scenario gross profit less planned ad budget = scenario gross profit - planned budget. This is not net income; fees, tax, delivery and other costs excluded.

## Production gates (HOLD)
Require authenticated tenant-scoped server data, verified payment webhooks and reconciliation, actual order states/refunds, provider-authorized advertising reporting, currency/timezone normalization, deduplication and event provenance. ROAS and CPA require defined attribution, valid denominators and consistent periods. Keep unknown, zero and incomplete data distinct. Do not publish or launch anything in CI. Physical-device and field performance remain unverified.
