# Krishna Portfolio — setup

## Files
- `README.md`: profile README content (copy to the special profile repository `KrishnaKapoor29/README.md`).
- `index.html`, `styles.css`, `script.js`: static portfolio website.
- `public/branding/krishna-mark.svg`: original K monogram.
- `public/images/engineering-banner.png`: generated engineering banner.

## Publish the GitHub profile README
GitHub displays a profile README only when a **public repository with the exact same name as the username** exists. Your profile currently exposes a repository named `KrishnaKapoor`, so I could not verify that the special profile repository `KrishnaKapoor29` already exists.

1. Create a new **public** repository named exactly `KrishnaKapoor29` (or use it if it already exists).
2. Put this package's `README.md` at the repository root.
3. Commit `public/branding/krishna-mark.svg` and `public/images/engineering-banner.png` in that same repository.
4. Commit the changes. Image URLs in the README expect the default branch to be `main`.

## Run the website locally
Open `index.html` in a browser, or run:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## Deploy
This is a static site and can be deployed to GitHub Pages, Netlify, or Vercel. Configure the deployment root as the project directory. Before publishing, replace `https://YOUR-DOMAIN.example/` in `sitemap.xml` with the actual canonical URL.

## Accuracy notes
The repository cards are fetched from GitHub's public REST API at runtime. The website does not invent repository descriptions or statistics. GitHub API rate limits and network failures are handled with a fallback link. No API token is required.

## Personal details to review before publishing
The public GitHub profile currently shows the LinkedIn slug `krishnakapoor290395`; the older profile README contained a different LinkedIn URL. This package uses the current profile link. Confirm it is the intended destination before publishing. The public README email has been retained; remove it if you do not want it displayed publicly.
