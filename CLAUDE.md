# Merchly Ventures clinic site

Static site published by Netlify from `main` (merchlyventures.co.in).

## Publishing rule (from the owner)
- Never push to `main` without asking the owner first and getting a clear yes. They pay Netlify credits per deploy.
- Batch small changes and ask "Publish now?" with a short list of what changed.
- Every time you ask, also send the owner a zip of the site (the repository files, without .git) so they can drag it onto Netlify's Deploys page themselves instead.
- Netlify only builds commits whose message contains `[publish]` (see netlify.toml). Use it only after the owner says yes.
- Don't put keys, setup links or patient data in this repository: it is public.
