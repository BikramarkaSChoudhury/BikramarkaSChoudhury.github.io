# Bikramarka — Portfolio

A minimal, responsive portfolio using plain HTML, CSS, and JavaScript. No dependencies, build step, external fonts, tracking, or backend. All imagery is supplied locally as original SVG illustrations.

## Personalize

Edit the `portfolio` object at the top of `script.js`:

- Replace the introduction, about text, and YouTube description. Set `bioComplete: true` to remove the temporary biography note.
- Set `email` to your email address, without `mailto:`.
- Paste your full HTTPS profile URLs for `scholar`, `youtube`, `github`, `linkedin`, `instagram`, and `x`. The initial URLs open the platform homepages; replace them with your personal profile URLs.
- Put your real CV in `assets/documents/Bikramarka-CV.pdf` and set `cv: "assets/documents/Bikramarka-CV.pdf"`.
- Put a portrait in `assets/images/` and update `portrait`, `portraitAlt`, and `portraitCaption`.
- Replace the two gallery entries with your images, descriptive alt text, and captions. Update `galleryNote` and change each image’s `type` to “Photograph” or a suitable label.

Edit `index.html` for section structure, the page title, or the search description. The name is also in the header, hero, footer, and portrait alt text. Colors, fonts, and spacing are in `styles.css`.

## Preview

Open `index.html` directly in your browser, or run from this folder:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000. Stop the server with Ctrl+C.

## Publish with GitHub Pages

1. Create a public GitHub repository. For a main personal site use `YOUR_USERNAME.github.io`; otherwise use a name such as `portfolio`.
2. Upload the **contents of this folder** to the repository root: all `.html` files, `styles.css`, `script.js`, `.nojekyll`, and `assets/`. Keep the `assets` subfolders intact.
3. Commit the files to `main`.
4. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.
5. When deployment completes, GitHub displays the live URL in Pages settings. A personal repository uses `https://YOUR_USERNAME.github.io/`; a project repository uses `https://YOUR_USERNAME.github.io/REPOSITORY_NAME/`.

All asset paths are relative, so the site also works under a project URL. If you upload the entire `portfolio` folder into an existing repository instead, choose that repository’s root as the publishing source and visit `https://YOUR_USERNAME.github.io/REPOSITORY_NAME/portfolio/`. GitHub’s branch publishing source selector supports root or `/docs`, not an arbitrary `/portfolio` folder.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Files

- `index.html`: page and accessible section structure
- `styles.css`: desktop/mobile layout and reduced-motion support
- `script.js`: personal details, profile links, and mobile navigation
- `assets/images/`: replaceable illustrations and favicon
- `assets/documents/`: your CV goes here
- `.nojekyll`: allows direct static publishing

There is no contact form service: the configured email link opens the visitor’s email app. Nothing has been uploaded or published automatically.

## Linked pages

The homepage is now a minimal introduction with hyperlinks. About, Academic (including CV), Images, YouTube, and Contact each have a separate HTML page. Edit navigation and internal page links in the HTML files; edit social and Scholar destinations once in the `portfolio` object in `script.js`. Initial social links lead to the platform homepages, not to personal accounts. Monochrome SVG social icons are bundled locally in `assets/images/`.
