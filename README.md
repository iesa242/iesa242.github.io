# iesa242.github.io

Source for my portfolio site: <https://iesa242.github.io/>

Plain HTML, CSS and JavaScript. There is no build step and no dependencies, so GitHub Pages serves the repository
as it is.

## What is here

| Path | What it is |
| --- | --- |
| `index.html` | Landing page: about, an interactive terminal, selected work, experience, GitHub activity, contact |
| `projects/sentra.html` | Case study: Sentra Guide (group project, Capital Hacks 5.0) |
| `projects/nexaconvert.html` | Case study: NexaConvert |
| `projects/aaf.html` | Case study: American Adirai Forum member portal |
| `css/style.css` | Styles for the landing page, and the colour and type tokens for the whole site |
| `css/case.css` | Layout for the case study pages |
| `js/main.js` | Landing page behaviour: terminal, scroll reveals, GitHub contribution calendar |
| `assets/` | Photo, favicon and logos |
| `serve.js` | A small static server for local preview |

## Run it locally

Requires Node.js. Nothing to install.

```bash
git clone https://github.com/iesa242/iesa242.github.io.git
cd iesa242.github.io
node serve.js
```

Then open <http://localhost:3000>. Expected output:

```text
mywebsite running at http://localhost:3000
```

Opening `index.html` directly in a browser also works. The case study pages need no JavaScript.

## Notes

- The GitHub section reads public data from `api.github.com` and a public contributions API in the visitor's
  browser. No token or key is used, and the page keeps its built-in numbers if a request fails.
- The terminal escapes anything the visitor types before it is written to the page.
- Scroll animations are skipped when the visitor's system asks for reduced motion.

## Credits

Written by me, with help from an AI coding assistant. Fonts are Bricolage Grotesque and JetBrains Mono from
Google Fonts. Company and school logos belong to their owners.
