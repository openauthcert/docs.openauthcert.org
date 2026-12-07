# OpenAuthCert Docs

Canonical public human-readable documentation for the Open Authentication Certification Initiative. Machine-readable certification specifications and registry data remain in the main repository.

Node.js 22: `npm install`, `npm run dev`, `npm run build`. Run `python3 scripts/check-links.py` after building to validate internal links and anchors.

GitHub Pages deploys to https://docs.openauthcert.org. CI validates generated links and checks published routes after deployment.

Dependency locking remains pending: generate and review a genuine npm lockfile before switching to `npm ci`.
