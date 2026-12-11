## Devansh Dalal - Engineering Portfolio

![Logo](public/favicon.ico)

<!-- <p align="center"><img src="./public/favicon.ico" /></p> -->

The homepage presents a career spanning performance-sensitive infrastructure, backend platforms, and search modernization. Three engineering case studies describe contribution scope, approach, engineering considerations, and qualitative outcomes. Professional content comes from `src/config.json` and does not depend on the GitHub API.

The separate **Github Repositories** page, reached through **Code**, still automatically lists public, non-fork repositories with descriptions, using the public GitHub API and a ten-minute localStorage cache. It retains date, language, and star sorting without a curated or featured selection. GitHub account settings, profile content, and pins are not managed by this project.

### The Competition

This project is actually the result of competition me and my brother([https://github.com/manish-dalal](https://github.com/manish-dalal/manish-dalal.github.io)) had for who makes a better portfolio page. We both shared the ideas and hence both ended up using the github APIs. Feel free to comment in issues.

### Prerequisites

Make sure you have NodeJS (v13.0.1 or higher) and npm (v6.12.0 or higher) installed.

### How to build

1.  Clone the repo.
2.  Install all dependencies using `npm install`.
3.  Change the user details in `src/config.json`, and the logo `public/favicon.ico` as desired.
4.  Start the project by running `npm start`.
5.  Publish the changes to your github portfolio page using `npm run deploy`.

### GitHub Pages publishing

`dev` contains the React source. `master` contains the compiled website and is the only branch allowed to deploy to the `github-pages` environment. In **Settings > Pages**, keep **Deploy from a branch** set to **master / (root)**.

A push to `dev` updates the source; it is not a production deployment. Run `npm run deploy` from the source checkout to build the app, copy the site logo, and publish the contents of `build` to `master`. The publishing command works on Windows as well as other platforms.

The resulting Pages run must target `master`. Do not rerun a rejected `dev` deployment or add `dev` to the environment allowlist: the source branch is not the compiled React site. The publisher preserves the existing `master` history and does not require a force-push.

### Static content and shareable URLs

`npm run build` runs `scripts/prerender.js` after the React build, using jsdom already supplied by the existing React Scripts toolchain. It renders the production bundle into HTML for the homepage, each case study, and the not-found page. Each case study gets its own title, description, canonical URL, and social-sharing metadata.

- `/work/search-modernization/`
- `/work/shared-authorization/`
- `/work/database-performance/`
- `/projects/` (live repository catalogue)

Case studies are written as real `index.html` files inside their URL directories, so GitHub Pages can serve direct visits and refreshes without a rewrite rule. Native navigation links work without JavaScript. React hydrates the professional pages when JavaScript is available; the catalogue remains client-rendered with a no-JavaScript link to GitHub. Legacy `/#/` and `/#/projects` bookmarks redirect to the corresponding direct URL while preserving the query string.

Legacy bookmarks are handled both on first load and when the fragment changes on an already-open homepage. Normal section anchors such as `#contact` are left untouched.

The build also creates `404.html`, `sitemap.xml`, and `robots.txt`. Use the npm build command rather than invoking React Scripts directly, or the prerendering step will be skipped.

### Customizations

The homepage uses these sections in `src/config.json`:

- `DISPLAYNAME`, `EMAIL`, `RESUME`, and social links control the identity and contact links.
- `PROFILE` controls the introduction, current focus, and career through-line.
- `CASE_STUDIES` controls both the homepage work cards and the full case-study pages. Slugs must be unique lowercase URL segments. The diagrams are conceptual illustrations, not internal production topologies.
- `EXPERTISE` groups capabilities and supporting technologies.
- `EXPERIENCE`, `EDUCATION`, and `ACHIEVEMENTS` provide the career background.

Keep contributions accurate and suitable for public sharing. Case studies separate personal contribution from broader team rollout work and do not invent impact figures, architectural details, or leadership scope. Add measurements only when verified and approved for publication. The page uses web-native content; **View resume** links to the external URL in `RESUME` without embedding or publishing a PDF copy.

Update the title, description, canonical URL, and social-sharing metadata in `public/index.html` when customizing the identity. The checked-in `public/social-preview.png` is a 1200 x 630 text-based sharing card. On Windows, regenerate it from the profile name, headline, and role with:

```powershell
.\scripts\generate-social-card.ps1
```

This optional graphics script uses Windows System.Drawing; it is not required for builds on other operating systems.

Customize repository images on **Github Repositories** by placing a `logo.png` (preferably a 256 x 256 PNG with a transparent background) in each repository's default branch. If no logo is found, the image falls back to a programming-language icon. GitHub requests follow pagination, report failures and rate limits with a retry option, and never block the professional homepage. No API token is required or included in the client.

### Validation

Run the focused checks with `npm test -- --watchAll=false --runInBand` and create the static production output with `npm run build`.

The existing React Scripts 3 / Webpack 4 toolchain can report `ERR_OSSL_EVP_UNSUPPORTED` on modern Node versions. If that occurs, enable the legacy provider for the build process only:

```powershell
$env:NODE_OPTIONS = '--openssl-legacy-provider'
npm run build
```

For `npm run deploy` on modern Node, set `$env:NODE_OPTIONS = '--openssl-legacy-provider'` in the same PowerShell session before running the command, so its build lifecycle receives the flag too. This does not change the GitHub Pages environment protection rules.

### Prettier and Precommit Hooks

Prettier is used for automatic code formatting. It's executed on every commit using a precommit hook.

## Contributing

Pull Requests and Suggestions are highly recommended.

## License

This project is licensed under the MIT License - check the [LICENSE](https://github.com/devanshdalal/devanshdalal.github.io/blob/dev/LICENSE) for details.
