# DPRN Canon Explorer

Main page of the SPRN canon explorer.

A static site built with native HTML, CSS, and JavaScript modules. No build step or package installation is required.

## Run locally

From the repository root, start any static file server, for example:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` publishes the repository root to GitHub Pages whenever changes are pushed to `main`. It can also be started manually from the repository's **Actions** tab.

For the first deployment, enable GitHub Pages in the repository settings and set **Build and deployment** → **Source** to **GitHub Actions**. The workflow publishes the site at the Pages URL shown in the deployment environment.

The HTML currently includes `noindex, nofollow`, so search engines are asked not to index the site. GitHub Pages sites are public; this directive does not restrict access.
