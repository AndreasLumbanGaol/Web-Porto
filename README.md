# Andreas Lumban Gaol — Portfolio & Connected Web Hub

Interactive Bento Grid portfolio built with semantic HTML, modern CSS, and modular ES modules—with zero build dependencies.

## Structure

- `index.html` — Main Bento Grid layout and Interactive Preview Modal
- `styles/main.css` — Responsive 12-column Bento Grid styling with Dark/Light theme support
- `data/ecosystem.js` — Single source of truth for profile info, connected websites, experience, and skills
- `scripts/app.js` — Dynamic rendering, tab switching, skill filtering, and modal iframe preview controller

## How to Connect More Websites

Open `data/ecosystem.js` and add a new object to `CONNECTED_WEBSITES`:

```js
{
  id: "my-next-web",
  title: "My Next Web App",
  subtitle: "Short description",
  url: "https://your-project.vercel.app/",
  domain: "your-project.vercel.app",
  category: "web-app",
  categoryLabel: "Web Application",
  status: "Live",
  featured: false,
  embeddable: true,
  accent: "cyan",
  summary: "What this project does and why it matters.",
  highlights: ["Feature 1", "Feature 2"],
  tags: ["HTML", "CSS", "JavaScript"]
}
```

Once saved, the new site automatically renders in the **Web Hub** Bento Grid with both a direct link and an interactive preview modal.

## Run Locally

You can open `index.html` directly in your browser, or serve it over HTTP:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy

Push this folder to GitHub and import the repository in **Vercel** (Framework Preset: `Other`, Output Directory: `.`) or enable **GitHub Pages**.
