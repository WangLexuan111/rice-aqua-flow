---
name: rice-aqua-flow
description: Analyze rice-fish and rice-snail co-culture material and energy flows from farm-gate input/output tables. Use for nutrient balances, internal circularity, energy return, uncertainty, QA, and reproducible static reports; do not use for pesticide risk assessment, full life-cycle assessment, or financial advice without additional fate, economic, and supply-chain data.
metadata:
  short-description: Reproducible material-flow and energy-flow analysis for rice-aquaculture systems
---

# Rice–Aqua Flow

## Objective

Turn farm-gate records for rice–fish or rice–snail fields into a reproducible, auditable comparison. Keep three ledgers separate: external material inputs, exported products, and internal recycling flows. Do not let internal flows enter external input totals twice.

Use the default functional unit **1 ha of paddy field during one rice season, farm gate**. Yield-scaled indicators are secondary and must name their denominator. Make no allocation claim unless an allocation rule and product prices or biophysical values are supplied.

## Required Inputs

Use UTF-8 CSV tables plus one JSON metadata/assumptions file. Read [references/schema-and-methods.md](references/schema-and-methods.md) before changing columns, equations, or system boundaries.

- `inputs.csv`: quantities, units, dry-matter fractions, nutrient fractions on a dry-matter basis, and embodied/direct energy per stated unit.
- `outputs.csv`: exported grain, straw, and aquatic products; never include internally returned material here.
- `recycling_flows.csv`: material generated in the system and returned to it, including recovery fraction.
- `assumptions.json`: boundary, functional unit, random seed, iteration count, and interpretation limits.
- `meta.json`: dataset status, version, and provenance.

Require `data_status` and `note` for every row. A farm record without measured dry matter, nutrient, or energy coefficients still needs the coefficient source recorded; mark estimated coefficients as assumptions.

## Workflow

1. Validate headers, allowed units/categories, numeric ranges, uniqueness, and missing provenance. Stop on schema errors; report suspicious balances without silently editing values.
2. Read the parameter file [scripts/flow-core.mjs](scripts/flow-core.mjs). Run [scripts/run_pipeline.mjs](scripts/run_pipeline.mjs) with explicit data and output paths:

   ```text
   node skills/rice-aqua-flow/scripts/run_pipeline.mjs --data data --site-data site/data --report site/assets/data.js --json outputs/analysis-results.json --markdown outputs/analysis-report.md
   ```

3. Check the generated QA block. The pipeline must preserve a warning whenever rows are assumptions or illustrative data.
4. Interpret in this order: external input structure → nutrient export and apparent surplus → energy return and intensity → internal circularity → uncertainty and one-at-a-time sensitivity.
5. Present intervals with their meaning. The default Monte Carlo perturbation is a row-level screening exercise, not a probability that the farm realizes a result.
6. Publish a self-contained report that shows formulas, boundary, data provenance, downloadable tables, and limitations next to the charts.

## Analysis Contract

- **External dry matter:** sum `quantity × dm_fraction` over mass-based inputs.
- **Nutrient input/export:** sum fresh quantity × dry-matter fraction × nutrient percentage; declare that percentages are on a dry-matter basis.
- **Apparent surplus:** external nutrient input minus exported product nutrient. Never label this as measured runoff, volatilization, or storage.
- **Nutrient export efficiency:** exported nutrient ÷ external nutrient input × 100%.
- **Total input energy:** embodied material/feed/fertilizer energy plus electricity, fuel, labor if declared, and machinery/services.
- **Product energy:** exported biomass energy plus useful energy in material returned internally. Keep solar radiation out unless it is actually in the input ledger.
- **Energy return on investment (EROI):** total output biomass energy ÷ external input energy.
- **Rice energy intensity:** external input energy ÷ exported rice tonnes.
- **Internal circularity:** internally recovered dry matter ÷ (external input dry matter + internally recovered dry matter) × 100%. State that this is a dry-matter throughput ratio, not an ecosystem service score.

Use the exact field definitions in [references/schema-and-methods.md](references/schema-and-methods.md). Add a new indicator only with a formula, denominator, and boundary.

## Quality Gates

Block completion if any of these fail: required columns, finite non-negative values, fractions between 0 and 1, nutrient percentages between 0 and 100, unique mode/item keys, at least two modes, or an output report that cannot run offline.

Always disclose these interpretive checks: negative apparent nutrient surplus, numerator/denominator inconsistency, recycled flow also present in external inputs, and uncalibrated assumption rows. An open paddy is not expected to close dry matter because sunlight, atmospheric deposition, biological fixation, and water are not all in the ledger; never force it to balance.

## Required Outputs

- Machine-readable results JSON with `meta`, `modes`, `comparison`, `qa`, and `raw`.
- Static web page assets that load without a server or external CDN and remain readable from 320 px upward.
- Markdown report using the same computed values as the web page.
- A workflow log naming commands, checks, versions, and any publication status.

Avoid ranking a mode as "best" from one indicator. Explain trade-offs among energy return, nutrient surplus, yield, circularity, and uncertainty.

## Domain Boundaries

The workflow supports material and energy accounting. It does not estimate greenhouse-gas emissions, nutrient leaching, pesticide fate, biodiversity, food safety, or net economic return unless those inventories and models are added explicitly. Treat literature-derived conversion factors as transferable only after checking climate, feed composition, product moisture, and local supply chain.
