# Design — TabServe site

World: **esnaf lokantası vitrini** (shop-window of a Turkish tradesmen's restaurant). The product is laid out behind glass in steel trays, each with a hand-clipped label card; enamel navy tile bands carry whole regions.

## Tokens
| Token | Value | Use |
|---|---|---|
| --navy | #234386 | enamel tile bands, links, brand |
| --navy-ink | #0f1d40 | headings, wall menu board, footer, text on orange |
| --orange | #ed7328 | the single action color (button fill), tray-card marker ink on dark |
| --orange-text | #d45f17 | orange words in large headings on light tile |
| --orange-deep | #b84f0c | hand-written tray tags, small orange text on white |
| --tile / --grout | #f6f7f9 / #e2e6ee | glazed white tile wall (56px grid) |
| --steel-1…4 | #f3f5f8 #cfd5df #9aa3b3 #6c7587 | tray rims, rails, clips |
| --ink / --ink-2 / --ink-3 | #141a2b #47506a #5f6779 | text |

## Type
- Signage / display: **Archivo Narrow 700**, tight leading (.98), sentence case.
- Reading and UI: **Archivo** (variable), 17px body, tabular numerals.
- Hand-written tray tags only: **Caveat 700**, rotated ±3°.

## Components
- `.tiles` / `.band`: tile wall and enamel navy band backgrounds (CSS grid lines + glaze).
- `.tray` > `.tray-in` + `.tag`: steel tray holding a real product screen, with clipped label card.
- `.rail` + `.order-slip`: steel rail; the one orchestrated motion (order slip travels to the kitchen ticket on load).
- `.board` + `.row` with dotted leaders: wall menu board listing every feature.
- `.slip`: adisyon ticket with torn edge, pinned on a rail (steps).
- Buttons: orange fill with navy-ink text (contrast 5.6:1), pill shape; quiet links underlined navy.

## Rules
- Every product claim is shown with a real demo-branch screenshot (assets/site/), labelled as sample data.
- Orange is the only action color. No emoji icons; inline stroke SVGs at 2–2.2px.
- One authored motion per page; respect prefers-reduced-motion.
