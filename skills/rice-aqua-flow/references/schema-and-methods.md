# Schema and methods

## System boundary and functional unit

The primary functional unit is **1 ha of paddy field over one rice season at the farm gate**. Inputs cross the boundary when they enter the farm production ledger. Exported products cross the boundary when they leave for sale, processing, or home consumption. Material returned to the same paddy—unexported straw and on-farm rice bran used as feed—is an internal circulation flow and is kept out of external input totals.

This is an attributional, per-hectare screening account, not a consequential life-cycle assessment. It does not allocate impacts among rice grain, straw, fish, and snails. A yield-scaled indicator uses exported rice mass only and is labelled accordingly, so co-products prevent it from being interpreted as a total food-system footprint.

## CSV schema

All CSV files are UTF-8 and have a header row. Percent fields are numbers from 0 to 100 and are on a dry-matter basis unless the field name says otherwise. Use dots as decimal separators and do not embed units in numeric cells.

### `inputs.csv`

| Column | Rule |
|---|---|
| `mode` | Stable mode identifier; at least two modes |
| `item_id` | Unique within mode |
| `item` | Human-readable item name |
| `category` | `rice_material`, `aquatic_stock`, `feed`, `fertilizer`, `soil_amendment`, `water`, `electricity`, `fuel`, `labor`, or `machinery` |
| `quantity` | Non-negative quantity per functional unit |
| `unit` | `kg`, `L`, `kWh`, `m3`, `person_day`, or `ha_service` |
| `dm_fraction` | 0–1; use 0 for non-material energy/labor/service rows |
| `n_pct_dm`, `p2o5_pct_dm`, `k2o_pct_dm` | 0–100, dry-matter basis |
| `energy_mj_per_unit` | Non-negative embodied or direct energy multiplier |
| `uncertainty_pct` | Relative 1σ perturbation used only for screening |
| `data_status` | `measured`, `reported`, or `assumption` |
| `note` | Coefficient provenance or explanation |

### `outputs.csv`

Use `mode,item_id,item,category,quantity,unit,dm_fraction,n_pct_dm,p2o5_pct_dm,k2o_pct_dm,energy_mj_per_kg_dm,uncertainty_pct,data_status,note`.

Allowed categories are `exported_rice`, `exported_straw`, and `aquatic_product`. `quantity` is exported fresh mass, `unit` is `kg`, and energy is per kg dry matter. Internally returned bran and straw belong in `recycling_flows.csv`, not here.

### `recycling_flows.csv`

Use `mode,item_id,item,category,gross_fresh_kg,dm_fraction,recovery_fraction,n_pct_dm,p2o5_pct_dm,k2o_pct_dm,energy_mj_per_kg_dm,uncertainty_pct,data_status,note`.

Allowed categories are `straw_return` and `bran_recycle`. Recovered dry matter is `gross_fresh_kg × dm_fraction × recovery_fraction`. A recycled bran flow derived from own paddy must be subtracted from exported paddy-equivalent rice so that bran does not appear in both external exports and circulation.

## Equations

For mode \(m\), external mass-based input \(i\), exported output \(o\), and internal recycled flow \(r\):

- \(DM^{in}_m = \sum_i q_i DM_i\)
- \(X^{in}_{m,k} = \sum_i q_i DM_i f_{i,k}/100\), where \(X\) is N, P₂O₅, or K₂O as declared
- \(DM^{rec}_m = \sum_r q_r DM_r \rho_r\)
- \(C_m = 100\,DM^{rec}_m / (DM^{in}_m + DM^{rec}_m)\)
- \(X^{out}_{m,k} = \sum_o q_o DM_o f_{o,k}/100\)
- \(S_{m,k} = X^{in}_{m,k} - X^{out}_{m,k}\)
- \(NUE_{m,k} = 100\,X^{out}_{m,k} / X^{in}_{m,k}\)
- \(E^{in}_m = \sum_i q_i e_i\)
- \(E^{out}_m = \sum_o q_o DM_o h_o + \sum_r q_r DM_r \rho_r h_r\)
- \(EROI_m = E^{out}_m / E^{in}_m\)
- \(I_m = E^{in}_m / (q^{rice}_m/1000)\)

`C` is an internal dry-matter circulation ratio. `S` is an apparent external balance; it pools real losses, unmeasured inputs, storage change, and model error. `I` is MJ per tonne of exported rice.

## Uncertainty and sensitivity

The pipeline samples every input, output, and recycling row with an independent truncated normal multiplier using its `uncertainty_pct`, a fixed seed, and 5,000 draws. It reports the 2.5th, 50th, and 97.5th percentiles of key indicators. This is a screening interval: coefficients are often correlated and several are assumptions, so do not call these confidence intervals for a population.

One-at-a-time sensitivity changes one input-energy or output-energy row by ±20% and records the resulting EROI interval. Use it to identify accounting leverage, not causal importance.

## Provenance and publication

An example dataset must set `meta.json.dataset_status` to `illustrative_demonstration`. The QA block then retains a visible warning. Replace rows with measured or cited site values before making management or policy claims.

The static site must embed processed data, open from a local file, avoid external network dependencies, and expose the source CSV files. Charts need labels, units, numeric values, and text summaries; color alone must not encode meaning.
