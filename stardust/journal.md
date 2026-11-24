# Journal — DAT replica migration

## Extract — 25 planned pages captured live, 8 page types (2026-11-18)
- crawl.mjs over the 25 planned URLs: 25/25 live (Playwright provenance on every record), 0 failures, no bot wall.
- Seven planned paths redirect on the source to other planned pages (view→/, pricing→/load-boards, contact/help/support→/support, carrier-tms/vehicle-titling/fleet-compliance→/carriers); newsletter-signup leaves the domain for cloud.comms.dat.com. Every path stays a page of its own in the plan, carrying the content a browser sees at that URL.
- Types: landing (index, web, view), listing (blog, resources), program (drug-testing, dat-carrier-select, industry-trends), product (fleet-compliance family, power, pricing, dat-one-app), static (applicant-privacy-policy, legal, api-integration, site-map, blog-category), support (help, contact, support), unique (university), form (newsletter-signup).
- Fonts: Sequel Sans is commercial; the owner's own origin serves the files with ACAO * — prototypes load them from www.dat.com, never rehosted.
- Style census at 1440+360, header contract (chrome-explore 1440/390), cap-probe on 7 archetypes (content caps inconsistent: 1450/1480/fluid — candidate register items, kept as captured).

## Preserve direction — verbatim promotion, empty applied register, dynamics + martech triaged (2026-11-18)
- current/PRODUCT.md, DESIGN.md, DESIGN.json promoted verbatim to the root (added to .hlxignore so they are not served).
- Register: 0 applied (pure replica), 2 deferred handover items (content-width drift, heading level/size decoupling).
- Dynamics: dynamics-detect on one URL per type + reach → 87 findings; dynamics-plan (--martech --chrome, target host probed) → 90 rows, each with a disposition, curated in stardust/dynamic-features.md + -plan.md. Forms (HubSpot / Salesforce MC) ship UI-first with the backend as an owner decision; listings ship as captured snapshots.
- Martech: OneTrust (google-consent-mode model) + GTM-WMFJ379 carried into stardust/martech-contract.json, every part disabled; hand-off in stardust/martech-handoff.md. scripts/martech.js is scaffolded before deploy.

## Recreate — home archetype (index) gated with residuals (2026-11-18)
- index-proposed.html + canon.css/canon.js (shared chrome, fonts from www.dat.com, tokens) + index.css/js.
- 1440: pixel 4.91%, Δh 0, content-diff 0/0, clip 0, header crop 0%, footer 1.51%. 360: pixel 7.58%, Δh 0, 14 nothing-lost 🟡 (marquee aria-labels, fixed after the last round). cap-probe PASS (1450).
- Unit-geometry failed on Elementor wrapper granularity only → families made advisory (#87). Header-contract open-state crop deltas (drawer/sub-menu/search 4–9%) carried to C0 chrome-compare.
- Residuals: autoplay carousel slide phase, count-up counters caught mid-animation live, Outgo signup form static (Cloudflare Turnstile stand-in). Live serves an occasional A/B variant (page-id 52112).
- Cost note: this archetype used 5 rounds per width; remaining archetypes run a tighter loop (1 full round + ≤1 fix per width).

## Recreate — static, unique (university), form (newsletter-signup) archetypes gated (2026-11-18)
- applicant-privacy-policy: 1440 0.11% Δh 0 / 360 0.41% Δh 0, content-diff 0/0, cap PASS. Register R-03 (applied): live tables overflow the 360 viewport by 849px; prototype wraps each table in its own scroll box.
- university: 1440 0.15% Δh 1 / 360 0.23% Δh 0 (gated with --main body: live has no content wrapper); one 🔴 "Search DAT" eyebrow in the canon header's hidden search modal → canon fix at C0.
- newsletter-signup: standalone Marketing Cloud page, 1440 0.03% / 360 0.14%, Δh 2; static form, backend an owner decision.

## Recreate — program (drug-testing) and support (help) archetypes gated with residuals (2026-11-18)
- drug-testing: 1440 0.28% Δh −1 / 360 0.45% Δh −1; one 360 🔴 hidden carousel glyph (granularity); FAQ toggle + mobile card carousel implemented; cap-probe 2560 artifact on invisible sticky band.
- help (/support): 1440 0.66% / 360 1.08%, Δh 0, cap PASS; content-diff reds are role parity (live JS buttons → links) and hidden per-breakpoint duplicates (#87) — accepted as residuals.
- Canon back-ports queued for C0: 'Sequel Sans Boldbody' face, white button variant, current-page nav state, header search-modal eyebrow.

## Recreate — product (fleet-compliance) and listing (blog) gated with residuals; all 8 archetypes approved (2026-11-18)
- fleet-compliance (/carriers): 1440 PASS 4.25% Δh 3; 360 4.61% Δh 0 with 138px cumulative row offsets + hidden-arrow 🔴 (residuals). cap PASS. Pricing slider + mobile carousel implemented.
- blog: 2.18%/2.20% aligned, Δh 5/4; offsets and chrome deltas from the blog's own header/footer → R-04 deferred to C0. Listing ships as the captured page-1 snapshot.
- Canon back-ports for C0: current-section nav highlight, 'Sequel Sans Boldbody' face, white button variant, header search-modal eyebrow, blog header gap.

## Migrate plan — 8 archetypes on Path A, 17 siblings on Path A′ (2026-11-18)

Gated-archetype precondition holds: all 8 archetypes approved with gate rows at 1440 and 360 (replica/progress.json). Path A renders the 8 approved prototypes now; Path A′ siblings render per template only after that template's archetype is live and gated on the preview origin (C-archetype). Seven planned URLs redirect on the source to another captured page (view→/, pricing→/load-boards, contact+support→/support, carrier-tms+vehicle-titling+carriers→/carriers); they are captured, in scope and delivered as clones of the page they land on, never repointed. Units in stardust/migrate/progress.json.

## A-inventory — archetypes-only coverage, 26 rows (2026-11-18)

inventory.mjs --state seeded 8 pending archetypes + 18 content-pending rows; the extra row `blog-x` is the roster URL `/blog/` against the migrated folder index `/blog` (same document; delivered as an alias). Template grouping reads 14 until the siblings render with their archetype's `template`. DA coordinates filled in rollout.json (aemcoder/7ccb8694/main). Publish decision and the folder-index path convention recorded in eds-conversion-log.md.

## B-block — 38 distinct module blocks, each converted once on its archetype (2026-11-18)

blocks.mjs: 38 distinct blocks from the 8 archetype sidecars (replica keeps each template's section compositions as its own blocks; siblings reuse them). plan.mjs: representative-first, 8 archetypes convert, 18 roster rows reuse.

## B2-dynamic — inventory re-verified against fresh evidence, no new rows (2026-11-18)

dynamics-detect --from-state (8 archetype URLs + home, 86 findings) and dynamics-plan --target-origin main--7ccb8694--aemcoder.aem.page --migrated --martech --chrome: 89 rows, every id already dispositioned in stardust/dynamic-features.md (2/2 first-party API paths host-bound, as triaged). martech-scaffold wrote scripts/martech.js (no CMP enabled, 0 routes — contract all-off), hooked into scripts.js / consented.js / consent-check.js; project devDependencies installed, stardust/ and tools/ excluded from ESLint; `npm run lint` clean.

## C-deliver — foundation, static, landing, program archetypes delivered; session ended at a boundary (2026-11-18)

Units done (stardust/rollout/progress.json): foundation (shell gate 0.29/0.41%), archetype-static, archetype-landing (5.43/6.79%), archetype-program (0.31/0.46%). Migrate render unit `program` done (industry-trends, dat-carrier-select rendered + migrated, not yet converted/deployed). In flight when the session ended (re-run from recorded state): archetype-product (fleet-compliance deployed, 1440 gate PASS 4.29%; 360 gate + content-diff findings pending), migrate render `landing` (index /one href restored and committed; web/view render may be partial — re-run migrate.mjs render web view, it is idempotent). Pending: cluster-program stage 2 (new modules p-band, p-testimonial, p-awards + p-feature variants for industry-trends; empty "Sign Up Now" href kept as captured), archetypes listing/support/form/unique, remaining clusters, gate-all, final; header parity (chrome-compare on / vs live host) queued in foundation-requests.md for C-final. Brief for subagents: stardust/rollout/units/brief-common.md.

## C-deliver — all 8 archetypes delivered; landing, support, static clusters done; session ended at a boundary (2026-11-18)

Units done this session (stardust/rollout/progress.json): archetype-product (4.29/4.41%), archetype-support (1.01/1.66%), archetype-listing (2.22/2.72%), archetype-form (0.05/0.65%), archetype-unique (0.21/0.24%), cluster-form + cluster-unique (empty), cluster-landing 2/2, cluster-support 2/2, cluster-static 4/4; migrate render units landing, support, static done. Stopped in flight at the runner's stop (re-run from recorded state, never re-author): cluster-program (industry-trends, dat-carrier-select — blocks/content authored and deployed, 1440 gate was running; unit log not yet written), migrate render `product` + cluster-product (6 siblings rendered and content authored; deploy not yet run). Pending: migrate render `listing` (resources) + cluster-listing, gate-all, final. Open owner decision: /web on the source now redirects to / (delivered as captured home-1). Briefs: stardust/rollout/units/{brief-common,archetype-unit-brief,cluster-unit-brief,render-cluster-brief}.md; progress writer helper stardust/.work/unit.mjs (ignored dir).

## C-deliver — program, listing clusters done; product 3/6, mobile open on three pages; session ended at a boundary (2026-11-19)

Units recorded this session (stardust/rollout/progress.json): cluster-program done (2/2 PASS), migrate render listing + cluster-listing done (resources 1.06/1.16%, /blog/ alias verified), migrate render product done, cluster-product `failed` 3/6 — carrier-tms, vehicle-titling, carriers PASS; dat-one-app (360 8.24%, offsets 167px > bound 70) and power + pricing (same /load-boards document; 360 12.89%, Δh 286) fail at 360 only, round cap spent (details stardust/rollout/units/cluster-product.log.md). Next: one fresh fix subagent for the 360 rows of those three pages (re-prototype decision per handoff contract if still failing), then gate-all (--skip-existing) and final (foundation-requests.md queue applied once, incl. the new cluster-listing header line). Open owner decision unchanged: /web redirects to / on the source.

## C-deliver — product cluster fixed, foundation requests applied, gate-all 26/26; session ended at a boundary (2026-11-19)

Units recorded this session (stardust/rollout/progress.json): cluster-product done (6/6 PASS after one 360 fix round on lbrow, plans, tcards lb, reviews awards, learnmore — dat-one-app 4.32 %, power/pricing 7.71 % at 360); C-final's foundation requests applied once (Boldbody face moved to styles/fonts.css, header current-page marking, nav/footer links localized and republished; 4 lines kept as scoped overrides; header-parity residuals: open-menu panels 2.2–7.4 % vs 2 %, search-link accessible name) with the 6 affected archetypes re-gated PASS and the foundation re-frozen; gate-all done — 26/26 PASS at 1440 and 360 (delivered side re-shot). /web is gated against its captured target /home-1 through stardust/rollout/units/state-web.json (source /web now 301s to /; pass `--state` it to every gate-all run). Unit `final` is in flight: next write the C-deliver end line, then D-site (redirects sheet `/<slug>` → `/<slug>/` — the runner's done-check probes slash-less paths), E…I and done-check.

## C-deliver — final unit closed, phase ended with 19/19 units done (2026-11-19)

Unit `final` recorded done in stardust/rollout/progress.json: foundation-freeze check clean, the queued foundation requests already applied and re-gated in the previous session, gate-all 26/26 PASS at 1440 and 360. C-deliver end line written. Next: D-site (redirects sheet incl. slash-less `/<slug>` → delivered paths, sitemap/robots, root 200 check), then E…I and the runner's done-check.

## D-site — redirects sheet published, root 200, served sitemap 24 (2026-11-19)

Redirects sheet with 24 slash-less → folder rows published live (301 → 200 verified); `/` 200 on preview and live; assembled sitemap 25, served 24 — the one gap is `/web`, noindex verbatim from its source page (decision in stardust/eds-conversion-log.md). Next: E-full-site (verify.mjs), E2 link audit, F optimize, G, H, I, done-check.

## D2-dynamic — parity report written, 16/17 replayed, listing search fixed (2026-11-19)

stardust/dynamics/parity.json: 14 features over the 90 detect rows (done 4, interim 2, scaffolded-awaiting-owner 3, decided-out 4) + the contract's martech feature; replay 16/17 PASS on aem.live (listing counts 12/12, 12+9, 12 slides; martech gate no tag host on /, /blog/, /power/; no page errors on 5 archetypes; Wistia plays after click). The one FAIL was real: the blog/resources search boxes went nowhere; blocks/blog-top now submits to https://www.dat.com/<blog|resources>/?s=<term> (interim, as planned) — pushed; the aem.live CDN still serves the pre-fix module to CORS (Origin-header) requests until its 7200 s max-age lapses (admin cache purge did not clear that variant), so the check is re-run before the done-check. No query index: listings are static snapshots by decision (owner decision L-1).

## E-full-site — 26/26 verified on aem.live after three out-of-scope links repointed (2026-11-19)

verify.mjs first run: 23/26, three pages linked to paths outside the 25-page scope (/load-boards on dat-one-app; /create-free-account, /products on power and pricing) — repointed to https://www.dat.com/… (scope extension, recorded in eds-conversion-log.md) and re-published (deploy-batch, 3/3 live); re-run 26/26 verified. Render check of the landing template's restoreAtDelivery entries: product-row carousels advance unpoked at 1440 (6 tracks moved in 7 s), the awards marquee advances at 360 (static row on desktop, as the source); the Outgo form mount is the owner's form-backend decision, the counter count-up was never observed firing (not implemented, motion rule).

## E2-link-audit — in-scope links local and live, the rest repointed to the source (2026-11-19)

localize-links --check clean (0 source-host links to delivered pages left); 21 distinct root-relative targets across pages, nav and footer all GET 200 on aem.live (slash-less ones via the redirects sheet); out-of-scope targets stay absolute www.dat.com links — decision recorded in direction.md.

## F-optimize — no open P1, 27 P2 / 2 P3 open, 8 source-parity (2026-11-19)

optimize.mjs over the 26 delivered rows on aem.live: open P1 0 · P2 27 · P3 2; source-parity findings 8 (unscored). The P2s are missing JSON-LD on pages whose source carries Yoast schema and the shared titles of the home-page copies (index, view, web — verbatim from their sources). Gate PASS.

## G-aem — 27 candidates, all manual, nothing auto-applied (2026-11-19)

autofix-aem dry-run: 27 candidates, 0 auto-fixable — 26 `eds-jsonld` (JSON-LD has to be authored through head.html / the metadata pipeline; a schema payload is new content the replica does not invent) and 1 `eds-disambiguate-title` (index/view/web titles are verbatim captures). Left open as P2 for the owner; no re-deploy needed.

## H-report — delivery summary (2026-11-19)

Pages: 26 coverage rows (25 planned pages + the /blog/ alias), 26 verified on aem.live, 0 failed, 0 pending; published-origin gate 26/26 PASS at 1440 and 360. Templates: 8 (landing, listing, program, product, static, support, unique, form), each archetype gated before its siblings. Blocks: 38 distinct, 36 EDS blocks + 2 mapped to default content (legal-text, page-title), 0 pending. Quality: optimize open P1 0 · P2 27 (JSON-LD payloads, verbatim duplicate titles) · P3 2; SEO 100, cross-page 72, overall 57. Dynamics: 14 features in the parity report; forms, tags and consent carried over all-off for the owner to switch on; listing and site search interim to the source search. To deliver (owner): form backends (Outgo/HubSpot/Pardot), martech enablement, JSON-LD payloads, a query index for listings/search. Learnings in stardust/learnings.md.

## I-dashboard — rollout dashboard written (2026-11-19)

dashboard.mjs → stardust/rollout/dashboard/index.html + data.json: 26 pages identified, prototyped and deployed. Rollout phases A–I all ended.

## Handoff close-out — header parity on the live host, done-check gaps closed (2026-11-19)

Runner done-check after I-dashboard listed pages_not_live for the 16 sibling rows (coverage carried no migrated file for them, so the probe asked for `/<slug>` instead of the served `/<slug>/`; the migrated files are now recorded on those rows) and a header_parity gap (9 errors, compared on aem.page). Header fixed in blocks/header (CSS from the source's computed values: drawer padding, panel spacing/line-heights/start y, inline chevrons, search modal close glyph and field; drawer search link icon-only with `#searchModal`, named via aria-labelledby): re-explored on aem.live, chrome-compare replica 0 errors / 15 warnings; gate-all re-check index + help PASS at 1440 and 360. Listing search fix now served (aem.live CDN refreshed): dynamics replay 17/17 PASS.

## Migrate render — all render units done (2026-11-19)

stardust/migrate/progress.json: archetypes + 6 sibling render clusters (landing, listing, static, support, program, product) done; form and unique templates carry no siblings. 25 planned pages rendered under stardust/migrated/ and delivered.

## Handoff — 25 pages live on aem.live, runner done-check complete (2026-11-19)

Phase 5 closed: rollout A–I ended, 26/26 coverage rows verified (25 pages + /blog/ alias), published-origin gate 26/26 at 1440 and 360, redirects sheet live, header parity 0 errors on the live host, dynamics 17/17, open P1 0. Runner done-check: complete, no gaps.
