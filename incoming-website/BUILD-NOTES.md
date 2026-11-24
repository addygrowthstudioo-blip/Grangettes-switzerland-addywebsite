# Holding folder — AQUA: Skincare (user's own code files)

STRICT RULE: build ONLY from these files, exactly as given. Do not mix in any other code.
Do not start building until the user uploads ALL files AND explicitly says "go ahead".

## Batches stored
- root: .env.example, .gitignore (as file.gitignore), bun.lock, index.html, metadata.json, package.json, README.md, tsconfig.json, vite.config.ts
- batch-2: App.tsx, CatalogContext.tsx, data.ts, ErrorBoundary.tsx, index.css, main.tsx, types.ts, vite-env.d.ts
- batch-3: BackToTopWidget, BlogSection, BrandStorySection, CartDrawer, CircularText, CompareSection, ConvictionsPage, DnaSection, EditorsEditSection, FaqSection
- batch-4: Footer, HeroParallax, InstagramSection, InteractiveHoverText, MostLovedSection, Navbar, PrivacyPolicyModal, PrivacyPolicyPage, ProductCard, ProductDetailPage
- batch-5: QuickViewModal, RollingText, SeasonSaleSection, Testimonials, TransformSection
- media/: 50 CDN asset pointers (images + mp4 videos), no binaries in repo

## Still expected from user
- public/ folder
- any remaining src files
- explicit "go ahead"

## Build-time to-dos (do NOT do these yet)
1. Re-create real folder structure (src/, src/components/, src/context/, src/data/, src/routes or App routing) — infer exact subfolder placement from each file's import statements.
2. media/ pointers must be imported where the user's code references those image/video filenames; keep the user's own filenames as the source of truth.
3. logo.avif is a brand mark: at build time also make a real square copy at public/favicon.png (AVIF -> PNG, padded not stretched) and point head().links { rel: "icon" } at it, then remove the template public/favicon.ico. A CDN pointer is not allowed for the favicon.
4. Gemini AI feature needs GEMINI_API_KEY (see .env.example) — add as a secret, never in code.
5. index.html / metadata.json carry the AQUA title and metadata — keep them, do not replace with template defaults.
