- archetype-listing | h1 rhythm: `.default-content-wrapper:has(> h1:last-child) + *` gives 48/64px, the hub's h1 → .faq gap is 32/48px (empty .emergency_area collapses) | proto help-proposed.html h1 y=223 h=50 → .faq y=321 @1440; y=124 h=36 → y=192 @360 | listing (help) (overridden in faq-box `.topics`)
- archetype-unique | chapter sections: `main .section > .default-content-wrapper:has(> h2:first-child)` adds 56/80px on top of the 48/64px section gap when a section opens with its h2 (source: one `<section>` per h2, h2 flush at the section top) | proto help-dial4-html-proposed.html: section gap 64px @1440 / 48px @360, h2 margin-top 0 | unique (help-dial4-html) (overridden in anchor-tiles.css via section style `chapter`)

## C-final disposition (2026-11-08)
- archetype-listing h1 rhythm → kept as the block-scoped override in faq-box `.topics`: one template only, gated 1440 0.02% / 360 0.13%; a foundation rule would only relocate it.
- archetype-unique chapter sections → kept as the section-style `chapter` override in anchor-tiles.css: one template only, gated 1440 0.79% / 360 7.07%; no other template opens sections with an h2.
