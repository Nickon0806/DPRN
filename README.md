# DPRN Canon Explorer

Main page of the SPRN canon explorer.

A static site built with native HTML, CSS, and JavaScript modules. No build step or package installation is required.

## Run locally

From the repository root, start any static file server, for example:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Update the Nickonian dictionary

Add each headword and its Polish definition to `lexicon.js`. In `lexicon-en.js`, use the lowercase headword as the key for its English meaning. Separate distinct meanings with `;` so each one can be found by an exact search.

Run `node --test` with Node.js 24 to check English coverage, search in both languages, and language switching. The site itself needs no Node.js installation.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` publishes the repository root to GitHub Pages whenever changes are pushed to `main`. It can also be started manually from the repository's **Actions** tab.

For the first deployment, enable GitHub Pages in the repository settings and set **Build and deployment** → **Source** to **GitHub Actions**. The workflow publishes the site at the Pages URL shown in the deployment environment.

The HTML currently includes `noindex, nofollow`, so search engines are asked not to index the site. GitHub Pages sites are public; this directive does not restrict access.

## Public source availability

ChatGPT Space and Library links require access to their original account and are not public source copies. The supplied materials are available under `sources/` and linked from the **Źródła i statusy** dialog. The Lore Canon file is an editorial digest, not a verbatim complete copy; the Master Canon is reformatted. The original `nickonian.md` and Workshop materials were not supplied; Nickonian 0.3.0 is explicitly a reconstruction, not the recovered original.
