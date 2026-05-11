# Personal Website

This is a simple editable general portfolio website built with plain HTML, CSS, and JavaScript. It has an Apple-inspired dark hero, smooth reveal animations, profile sections, project showcase sections, and no build step.

Live site:

```text
https://eeyx1.github.io/
```

## How To Edit

- `index.html`: edit the page words, links, section order, contact email, and image paths. Search for `EDIT:` to jump to the parts meant for you to change.
- The homepage is your general profile. The FYP is only one featured project section, not the whole website identity.
- `styles.css`: edit colors, spacing, section layout, button style, and animation timing. The main colors are at the top inside `:root`.
- `script.js`: edit the mobile menu, scroll progress bar, reveal animation, hero motion, and copy-email button behavior.
- `assets/`: replace `profile-photo.png`, `project-summary.png`, `system-architecture.png`, `window-size-comparison.png`, or `rf-feature-importance.png` to change the visuals.

## Quick Edits

- Change email: open `index.html` and replace `add-your-email@example.com`.
- Change GitHub link: open `index.html` and replace the GitHub URL in the hero button.
- Change LinkedIn link: open `index.html` and replace the LinkedIn URL in the contact section.
- Change your profile picture: replace `assets/profile-photo.png` with a new image using the same filename.
- Change the project summary image: replace `assets/project-summary.png`.

## Open Locally

Open `index.html` directly in a browser, or run a simple local server:

```powershell
cd C:\Users\60139\Desktop\FYP1\personal-website
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Publish Later

This folder can be uploaded to GitHub Pages, Netlify, or Vercel as a static website.
