# Dynamic features plan — www.vwfs.ch

| phase | deliverable | authoring contract | verification | owner decision | effort |
|---|---|---|---|---|---|
| static (rollout C) | hero block (rows 1), contact form UI (row 2, submission off), fr/it home pages (row 6) | hero: image + title + text rows; form: field list authored in the block | replica gate (pixel + content) at 1440/360 | none | in archetypes |
| D2 interim | `scripts/martech.js` from `martech-scaffold.mjs` (rows 3–5, all disabled) | `stardust/martech-contract.json` | `dynamics-check.mjs` martech feature: `/` requests no tag/CMP host | enable routes | small |
| owner | form backend + reCAPTCHA key (row 2); fr/it scope (row 6) | — | parity.json `form-submit` once wired | yes | owner |
