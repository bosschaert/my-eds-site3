# Next session — start here
C-deliver is open. Done units: foundation (frozen), archetype-static, archetype-listing, archetype-landing.
cluster-static is `running`: all 6 siblings are LIVE (stardust/deploy/ledger-cluster-static.json); 360 gate 6/6 PASS;
its subagent was stopped mid-unit after pushing a fix — re-gate the 6 at 1440 (and 360 if blocks changed after the
22:24 checkpoint), record migrate.mjs gate sidecars + coverage, then mark the unit done. Then archetype-unique
(help-dial4-html: video-modal, step-cards, advisor-cards, flow-steps; reuse accordion/phone-panel/faq-band), gate-all,
final (apply stardust/rollout/foundation-requests.md once), then D–I and done-check. Notes: gate-all --eds-host needs
https://; /help DA path is /help/index (bare /help 404 → redirect in D-site); mark-deployed.mjs in .work/rollout/probes.
