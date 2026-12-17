# TESOT MVP Acceptance Registry — SCREEN 06 V2.0
Date: 2026-12-17. Scope: local browser MVP, Intro through Screen 06. Status: BROWSER CI ACCEPTED; production integrations remain HOLD.

## Evidence identity
- Tested source: `46feb08152c4b58e0cbf68ef5520567ad3688b5d`
- Prior final documentation HEAD: `47d5965ab72561135464af0aaea2316a76545f6d`
- Historical accepted SCREEN 05: `6fa55a4a82cc93e55c9e05efd1fd8f7f506c55bb`, tested `e366bf2b9a3cc7af97946862e4588b3419ca3d55`, run 50076398133.
- Final tested run: [50082990470](https://github.com/amediateam/demo/actions/runs/50082990470).
- Four jobs completed success: verify 154408475431, cross-browser 154408475611, lighthouse 154408475163, add-product 154408474740.
- Comparison of tested source and prior final HEAD: only docs/dashboard-data-contract.md added. This registry is documentation only. No new runtime change or test threshold relaxation. No extra CI run claimed.

## Acceptance counts
| Suite | PASS entries | PASS groups |
|---|---:|---:|
| Intro regression | 136 | 11 |
| Intro cross-browser | 144 | 12 |
| Add Product | 270 | 9 |
| Editor V1 | 108 | 9 |
| Editor V2 | 198 | 9 |
| Studio V1 | 153 | 9 |
| Studio V2 | 432 | 9 |
| Promote V1 | 297 | 9 |
| Landing V1 | 360 | 9 |
| Dashboard V1 | 369 | 9 |
| Total | 2467 | 95 |

Entries are test-report records, not independent features. All 2098 historical entries and 86 groups have identical check-label lists to the SCREEN 05 baseline (1818 E2E + 136 regression + 144 cross-browser); all four historical ZIP SHA-256 values verified. Historical screenshots preserved in the original archives, not asserted byte-identical to new screenshots. Current run contains 239 browser screenshots (198 E2E + 20 regression + 21 cross-browser), nine additional exported PNG files and 81 successful PNG signature checks in the browser suite. The nine archived PNGs independently verified for PNG signature and exact 1080x1080, 1080x1350 or 1080x1920 dimensions. Dashboard 41 entries per browser/viewport group, Chromium, Firefox and WebKit x 320x568, 390x844, 768x844. Intro motion 73 samples per engine = 219; max sampled opacity delta 0.437741; max sampled visible position delta 16.706704 px; 33 release samples per engine settle at scale 1.

## Immutable artifact index
All four downloaded ZIP digests were checked against GitHub.
| Artifact ID | Contents | SHA-256 |
|---|---|---|
| 17130881893 | E2E, QA JSON, screenshots, exports | e147fa2c78214c3adc763ec17283e4e6388f4d9e3e834bfe4a9baf787acaeabf |
| 17129904518 | Intro regression | 2f1575e460e5c91dde8c7a63d49e3495606eb6591e71f6faa3c664f614d5cb2e |
| 17128573059 | Lighthouse | 80204ca006ae8745cd21b3ea5cfdce53e9d77e51b5ce95d9741293786829cebe |
| 17128438490 | Intro cross-browser/motion | a11584494a53a2a88ba3ff0921b7628d8ccc3c8237a00b41e9228af814d82c64 |

Historical run 50076398133 artifacts (verified):
- 17126692856: 31d55f7758ddbae042daca516bca04ab2159facf37c8f366adbe2ae3ef46e164
- 17127412537: 1aa747a305f262c7abefcba858b3a0a0b39a6f334965e3f4448a9d5249ff6fe6
- 17127871002: 110e14791a433e333336fdc04dc2db5c951c96a84c145e690ec89d999b3cdc49
- 17128125642: 623fbfa74ae429c0f99eb2f16f3d1de6b6b1d767ebf3b195048df04bd4bcd890

## Performance, accessibility and identity
Lighthouse 13.9.0: all three runs 100/100/100/100 (performance/accessibility/best practices/SEO). Median FCP/LCP 759.3605 ms; TBT 12.5 ms; CLS 0. Laboratory Intro only, not field CWV or per-screen Lighthouse. Axe WCAG-tagged checks pass in executed scenarios, not full manual accessibility certification. Physical iOS/Android/Safari not certified by headless WebKit.
Design System V1.0 root tokens confirmed #F9FAF7, #171A16, #DFF2A5, #6A7165. Intro demo photo SHA-256 bebf387a85a37dfdfa363f353aca7268b19df7eb696da1463ed17b9ce31b8a7f; E2E asserts original uploaded data URI at downstream screens. PNG exports test sample RGB and original identity, not universal visual equivalence. DOM preview/export pixel-perfect parity remains HOLD. Intro spring and reduced-motion scenarios pass.

## Dashboard verified example (test fixture, not sales)
Exported local JSON: schemaVersion 1, status local_planning_only, currency UZS. Price 349000, cost 220000, gross 129000, margin 36.96275071633238%, confirmed planned budget 700000, units to cover advertising 6. Hypothetical 20 units: revenue 6980000, gross profit 2580000, gross less planned ad budget 1880000. Checkout subtotal null in this export because review was invalidated; later test confirms reviewed 698000 subtotal remains separate from revenue. Eight actual metrics null, four providers not_connected, all four execution flags false. Period selector only a local preference; no actual data query. Gross less ad budget is not net profit. No forecast or actual transaction is claimed.

## Gates
PASS (tested scenarios): seven screen navigation, UZ/RU, production build, cross-browser, compact Intro geometry, accessibility checks, motion, local input validation, IndexedDB persistence/recovery, original photo identity, PNG/TXT and JSON export, campaign/checkout/dashboard arithmetic, no external requests and no runtime errors in the E2E path.
HOLD: physical camera/device tests, native haptics, real-user performance, full manual accessibility audit, pixel-perfect preview/export parity, authenticated multi-tenant server, URL import, real AI image/video and landing generation, Meta/Telegram authorization and reporting, Click/Payme payments and callbacks, inventory/order/delivery backend, actual metrics attribution, security/production audit and public deployment.
No actual ad, public product page, order, payment or sales statistic created. Local single-draft prototype only; no claims of production readiness.

## Decision
All seven local browser screens accepted at tested commit. No confirmed defect in this closing run requiring a runtime change. This registry records existing run evidence; no new browser execution after the documentation-only commit. Preserve historical artifacts and keep remaining HOLD gates open.
