# TESOT SCREEN 04 — provider integration boundary (V1.0)

## Current prototype
- Campaign builder is local-only. Instagram, Facebook and Telegram are planning selections, not connected accounts.
- `src/app/campaign-plan.ts` validates and serializes an internal, versioned plan. Its JSON is not a Graph API request.
- Currency is UZS, daily budget is the combined budget across selected channels, and duration is an integer number of days. The limits in this UI are local prototype limits, not platform minimums. No exchange conversion, taxes, fee estimate, delivery forecast, or channel allocation is performed.
- Audience "interest" is only an intent placeholder. No actual interest identifiers or targeting rules are selected. Objective "sales" is a business intent, not an API objective code.
- UGC is a storyboard, not an uploadable video. The export contains only product metadata and settings, not the photo or credentials.
- The browser stores a single product/campaign draft in IndexedDB. No provider credentials, tokens, remote account IDs, payment instruments, or real campaign IDs are stored or invented. No payment or launch action exists.

## Future backend adapter (HOLD)
1. Authenticate the merchant, isolate each tenant, and authorize access to explicitly selected provider-owned business assets. Verify Meta business/app review requirements and eligible permissions before implementation.
2. Keep credentials and access tokens server-side; encrypted storage, revocation, least privilege, tenant-scoped access and audit trail. Do not put secrets in client bundles or exported plans.
3. Resolve actual advertising accounts, page/Instagram identity, creative asset and destination URL. Validate policy eligibility, available placements, accepted objectives, targeting and currency rules against the supported API version.
4. Resolve account currency and minor units with an explicit quote and approval; obtain actual fees and funding/payment readiness. Do not send the aggregate UZS amount as a provider budget.
5. Allocate budget to providers explicitly; review schedule/timezone, targeting, attribution, destination and media format. UGC plans require a real approved video asset before video placements.
6. Generate provider-specific requests on the server only after validation. Create paused resources where supported; preview and require explicit merchant approval before activation. Idempotency, reconciliation, bounded retries, errors, rate limits, cancellation and spending limits are required.
7. Keep Telegram as a separate provider adapter with its own eligibility, billing and destination rules; no assumption that Meta handles Telegram.
8. Integration acceptance requires authorized test accounts, actual sandbox or permitted test operations, approved credentials and provider responses. No live spending in CI. Maintain blocked status until evidence exists.

Official starting points for future implementation:
- https://developers.facebook.com/docs/marketing-apis/
- https://developers.facebook.com/docs/business-management-apis/
- https://developers.facebook.com/docs/development/release/tech-providers/

These links are references for a later integration, not evidence of access, current approval, or a verified API contract. Confirm API version and policies at integration time.

## Acceptance
Browser tests must confirm budget arithmetic, validation, persistence, no external requests, no provider connection or execution, and safe local JSON export. Physical devices, real provider integration and billing remain HOLD.
