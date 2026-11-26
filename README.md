# InfCoiL project website

Public website: https://infcoil.github.io/

This repository contains the independent static project page. Code release is pending and can be updated independently. The current code
checkout remains separate; the public page will link it once anonymously accessible.

GitHub Pages: Deploy from a branch → gh-pages → /(root).
No build step is required. Local preview: `python serve.py --port 8768 --directory .`.

The homepage retains the table and tripod videos. Recording provenance is
archived in the existing media manifests. Earlier comparison assets remain
in the repository but have no homepage entry. The interactive viewer remains
withdrawn; do not republish it until the planner and controller run in the loop.

See assets/v2/long-motion-provenance.json for recording metadata and
assets/v2/motions.json for source hashes. Library licenses are under vendor/.

## Minimal presentation

White single-column layout: title and authors, two videos, a separate Abstract,
the paper's method figure with its verbatim caption, Table 1, and BibTeX.
The former viewer URL redirects to the project page. No build tools or external fonts.

Research prose comes from `neurips_2026.tex` at paper commit `946bb8b`.
`content-provenance.json` records the exact source abstract, Figure 1 caption,
Table 1 introduction, caption, row labels and all 40 numerical values. TeX styling
and mathematical markup are converted for HTML; the abstract’s trailing
project-page self-reference is omitted on the homepage. The figure PNG is byte-identical to a render of
`Figure/md4_cropped.pdf` at that commit.

Keep homepage prose aligned with the manuscript. Do not add checkpoint,
recording-protocol, or interpretive descriptions. Source evidence and technical
metadata belong in repository manifests, not in the public page body.

The spring logo is an editable vector in `assets/logo.svg`, used beside the title
and as the favicon.

Editable files: index.html, styles.css and app.js.
Verification is recorded in verification.json; asset hashes in asset-manifest.json.
