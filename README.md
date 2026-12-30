# Modern Developer Portfolio

A fast, zero-dependency developer portfolio website built with semantic HTML, modern CSS custom properties, and vanilla JavaScript.

## Features

- **Dual Theme (Dark / Light)** with system-preference detection, zero-flash initialization, and `localStorage` persistence.
- **Single-File Content Config (`data.js`)** so you can customize your name, bio, metrics, projects, experience, stack, writing, and social links in one place.
- **Interactive Project Showcase** with category filtering, Grid/List layout toggle, pointer-tracking card spotlight, and keyboard-navigable Case Study modal (`←` / `→` / `Esc`).
- **Command Palette (`⌘K` / `Ctrl+K`)** for instant keyboard navigation across sections, projects, theme switching, and quick actions.
- **Developer Console Snapshot** in the hero with interactive tabbed views (`profile.ts`, `now.json`, `links.sh`).
- **Live Local Time Readout**, one-click copy email with toast feedback, scroll-spy navigation, accessible focus management, and `prefers-reduced-motion` support.
- **Validated Contact Form** ready to wire to Formspree, Web3Forms, Resend, or your own backend endpoint.

## Running Locally

Using Python (no Node required):

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Customizing

1. **Edit profile & content**: Open [`data.js`](./data.js) and replace the sample `Alex Rivera` details with your own information.
2. **Swap images**: Replace the generated artwork in `./assets/` (`project-pulseboard.jpg`, `project-relay.jpg`, `project-kinetix.jpg`, `project-foundry.jpg`, `studio-desk.jpg`) or update their paths in `data.js`.
3. **Adjust accent color**: Tweak `--accent` and `--accent-soft` at the top of [`styles.css`](./styles.css).
4. **Connect the contact form**: Replace the demo handler in `initContactForm()` inside [`script.js`](./script.js) with a `fetch()` POST to your preferred form endpoint.

## Deploying

Because there is no build step, you can deploy the directory directly to GitHub Pages, Netlify, Vercel, or Cloudflare Pages.
