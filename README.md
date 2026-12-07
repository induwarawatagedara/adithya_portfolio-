# Creative Portfolio Website

A static, responsive editorial portfolio built with plain **HTML5, CSS3, and Vanilla JavaScript**.

## Editing Your Content
1. Open `content.js` — every piece of text, link, project entry, testimonial, and image path is stored there in one place.
2. Replace the placeholder images inside `/assets/` with your own photos (or update the filenames in `content.js`).
   - Transparent PNG cut-outs work best for `portrait-hero`, `portrait-about`, `portrait-education`, and `portrait-contact`.
3. To hide the **What Clients Say** section, set `testimonials: "none"` (or `[]`) in `content.js`.

## Running Locally
- Open `index.html` directly in any browser, **or** serve the folder locally:
  ```bash
  python -m http.server 8080
  ```
  Then open `http://localhost:8080`.

## Deploying for Free
Upload the folder (or push to a repository) on **GitHub Pages**, **Netlify** (drag-and-drop), **Cloudflare Pages**, or **Vercel** — no build step required.
