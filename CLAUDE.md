# Fence Company KC — Integrity Construction KC

## Quoting

Use `/quote` to generate fence quotes. Pass the customer details as arguments, or paste the form submission / email thread directly.

Examples:
```
/quote 338 LF, 6' privacy fence, 1 wide gate, pine PT, no demo
/quote [paste email thread]
```

The quote skill reads from `pricing_config.json` for all rates, materials, and current Menards prices. When prices are updated (via weekly scrape or manual correction), only `pricing_config.json` needs to change — the skill recalculates automatically.

## Pricing Architecture

```
pricing_config.json      ← rates, fence types, material prices (THE source of truth)
menards_prices.json      ← full Menards product catalog with SKUs/URLs (reference)
pricing_data_full.json   ← raw Google Sheets export (36 tabs, for cross-reference)
```

### Key Pricing Rules
- **All 2x4s** = pressure-treated ground-contact #2 from Menards (any fence type)
- **4x4 posts** = fence height + 2ft (buried). Use PT pine unless customer specifies cedar
- **Post Master / PM** = Lifetime Steel Post from Menards (not wood)
- **Nails/fasteners** = fixed prices, never update
- **Steel fencing** = requires in-person quote, cannot be automated
- **Gate hardware** = National Hardware hinge & latch set from Menards
- **Markup** = 20% over (material + labor + sales + demo)
- **Labor** = $16/LF, **Sales** = $3/LF, **Demo** = $5/LF

### Updating Prices
Material prices come from Menards and change weekly. Update `pricing_config.json` > `menards_price_keys` with new prices. The `menards_prices.json` file has the full SKU/URL catalog for scraping.

## Project Files
- `index.html` / `styles.css` / `quote-calculator.js` — website/calculator
- `pricing_config.json` — **master pricing config** (edit this to change quotes)
- `menards_prices.json` — Menards product catalog with URLs
- `pricing_data_full.json` — raw spreadsheet data (36 tabs)
- `.claude/commands/quote.md` — the /quote skill
