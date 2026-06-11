# String Counter

A static guitar string picker and evergreen buying-guide site for GitHub Pages. It asks six customer-facing questions, recommends 2-3 string sets, and sends each product button to an Amazon search URL with the affiliate tag:

```text
heritagelawof-20
```

## Files

- `index.html` - homepage and string picker
- `tuner.html` and `tuner.js` - free browser microphone guitar tuner with standard and alternate tuning presets
- `styles.css` - responsive visual design for the picker and guide pages
- `app.js` - questions, product catalog, scoring, and Amazon search-link generation
- `assets/string-picker-workbench.webp` - optimized hero image used by the first screen
- `assets/string-picker-workbench.png` - PNG fallback and social preview source image
- `assets/favicon.svg` and `site.webmanifest` - lightweight browser branding
- `guides/` - evergreen internal guide pages with paid Amazon search links
- `about.html`, `privacy.html`, `affiliate-disclosure.html`, `site-map.html`, `404.html`
- `robots.txt`
- `.nojekyll` - tells GitHub Pages to serve the site as plain static files

The homepage and guide pages include JSON-LD structured data for the picker, FAQ, guide collection, and individual
guide articles. This is invisible to visitors but helps search engines understand the site structure.

## Host On GitHub Pages

1. Create a new GitHub repository.
2. Upload the contents of this folder to the repository root.
3. In GitHub, open `Settings` > `Pages`.
4. Set the source to the main branch and root folder.
5. Save, then use the GitHub Pages URL once it finishes publishing.

## Recommended Domain Setup

Buying a short domain is optional, but it is better for trust than a long default GitHub Pages URL.

Use a `www` custom domain such as:

```text
www.yourdomain.com
```

GitHub recommends `www` subdomains as the most stable custom-domain type. If you configure both the apex domain and `www` with your DNS provider, GitHub Pages can redirect between them.

Do not create redirect pages or cloaked links that send visitors through your own URL before Amazon. The site uses direct Amazon search links with the affiliate tag.

When you have a real domain, add a file named `CNAME` at the repository root containing only your chosen custom domain, for example:

```text
www.yourdomain.com
```

No `CNAME` file is included yet because using a placeholder domain would break GitHub Pages.

## Editing Recommendations

Open `app.js` and edit the `products` array. Each product has a `search` field; that text becomes:

```text
https://www.amazon.com/s?k=<encoded search>&tag=heritagelawof-20
```

The app intentionally uses broad Amazon searches instead of exact ASIN links so the page does not break when product listings change.

## Launch Checklist

- Confirm your Amazon Associates account accepts the site URL you will publish.
- Publish this folder as the GitHub Pages site root.
- Test three picker paths after publishing.
- Open the tuner from the published HTTPS URL and confirm microphone permission works for Standard and one alternate tuning.
- Click one paid link and confirm the URL includes `tag=heritagelawof-20`.
- If using a custom domain, verify it in GitHub and enable HTTPS.
- Test the published URL with Google's Rich Results Test to confirm the FAQ and article structured data can be read.
- After the final URL is known, replace social preview image paths with absolute URLs if your sharing previews need them.
- Optional after the final URL is known: create an XML sitemap with absolute URLs. The included `site-map.html` already gives visitors and crawlers internal links.
