# WORKSPACE X — Jewellery CAD Project Manager

A mobile-first, offline-first project tracker for jewellery CAD work. Built with plain HTML, CSS, JavaScript and IndexedDB. No npm, Node.js, framework, API, backend or account required.

## Features in this starter release
- Mobile-first dashboard and navigation
- Orders, Working, Completed and Archived views
- Category-based serial numbering
- Project details: customer, weight, metal, dimensions, gemstones and notes
- Multiple local image/video attachments
- Search and category filtering
- Edit, status changes, archive and soft-delete
- JSON backup and restore including media
- Browser print-to-PDF
- Dark/light theme
- PWA manifest and service worker

## Run locally
For a quick preview, open `index.html` in a modern browser. Some browsers restrict IndexedDB or file handling for `file://` pages. For reliable storage and PWA installation, serve this folder from `localhost` or deploy it to an HTTPS static host such as GitHub Pages.

No build step is needed. The application is static source code.

## GitHub Pages
1. Create a new GitHub repository.
2. Upload the contents of this folder (not the outer ZIP).
3. In repository Settings → Pages, select deploy from the `main` branch and `/ (root)`.
4. Wait for GitHub Pages to publish the site.
5. Open the HTTPS site on Android Chrome. Use browser menu → Add to Home screen / Install app if offered.

## Data storage and safety
Project data and media are stored in the browser's IndexedDB on the device/profile where the app is used. Data does not automatically sync between devices or browsers. Export backups regularly and store them somewhere safe. Browser storage can be cleared by device/browser cleanup; backup is essential.

## Limitations
- This is an initial functional release, not a certified production system.
- Browser storage quotas vary by device and browser.
- PDF export uses the browser's print dialog; choose Save as PDF.
- Cross-device synchronization is not included.
- Service workers and PWA installation require HTTPS or localhost; opening the HTML file directly does not provide full PWA behaviour.
- Automated browser tests have not been executed in this generated package.

## Files
- `index.html`: application shell
- `css/styles.css`: responsive interface
- `js/database.js`: IndexedDB layer
- `js/app.js`: application behaviour
- `manifest.webmanifest`: PWA metadata
- `sw.js`: offline shell caching
- `assets/icons/icon.svg`: app icon

## QA status of this package
JavaScript syntax checks were run with Node's parser. Full real-device browser automation and Android/Windows acceptance testing have not yet been executed. Treat this as a reviewed starter build, not a guaranteed bug-free release. Known scope gaps include a dedicated trash/recovery screen for soft-deleted records and richer category-specific measurement fields.
