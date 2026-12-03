# Gayathri G, Portfolio Website

A plain HTML, CSS and JavaScript site (no frameworks, no build step). Works on phones and desktops.

## Folder structure

```
portfolio/
├── index.html        <- all the content (text, links, projects)
├── css/style.css     <- all the styling (colours, fonts, layout)
├── js/main.js        <- mobile menu, project arrows, active nav link
├── images/           <- your pictures
└── resume.pdf         <- resume.pdf
```

## Build it from scratch

1. **Install VS Code** from code.visualstudio.com.
2. **Add the Live Server extension** (Extensions icon, search "Live Server", Install). It reloads the browser each time you save.
3. **Create the folder** `portfolio`, then inside it the folders `css`, `js`, `images` and `assets`.
4. **Create the three files** and paste in the code provided:
   `index.html` in the root, `style.css` inside `css/`, `main.js` inside `js/`.
5. **Add your pictures** to `images/` with these exact names (or change the names in `index.html`):
   - `hero.jpg` (home photo, square works best)
   - `contact.jpg` (contact photo, square)
   - `project-1.jpg`, `project-2.jpg`, `project-3.jpg` (16:9 screenshots)
   Until a picture exists, a tinted placeholder with its file name is shown.
6. **Add your resume** as `resume.pdf`.
7. **Run it:** right-click `index.html` in VS Code, choose "Open with Live Server".

## Things to replace in index.html

Search (Ctrl+F) for these and swap in your own:

| Search for | Replace with |
|---|---|
| `your.email@example.com` | your real email (appears 5 times) |
| `YOUR-HANDLE` | your LinkedIn and GitHub usernames (appears 6 times) |
| `href="#"` in "Read case study" | link to the case study page or a Notion/Figma URL |

## Common edits

- **Add a project:** copy one `<article class="card"> ... </article>` block inside `<div class="track">` and paste it after the last one. The arrows and swipe pick it up automatically.
- **Add a skill, training item, certification or degree:** copy an existing `.box`, `<li>` or `.edu` block and edit the text.
- **Change colours:** edit the values under `:root` at the top of `style.css`. Everything else uses those variables.
- **Change fonts:** pick fonts on fonts.google.com, replace the `<link>` in the `<head>` of `index.html`, then update `--font-display` and `--font-body` in `style.css`. The heading font in your mockup looks like a custom one, so if you have its file, add it with `@font-face`.
- **Change when the layout switches to mobile:** the breakpoints are in section 8 of `style.css` (`1000px` for tablet, `760px` for phone).

## Test on your phone

- Same Wi-Fi: run Live Server, then open `http://YOUR-COMPUTER-IP:5500` on your phone.
- On desktop: press F12, then the phone/tablet icon to preview screen sizes.

## Publish for free

- **Netlify Drop:** go to app.netlify.com/drop and drag the `portfolio` folder in. You get a live link in seconds.
- **GitHub Pages:** push the folder to a repo, then Settings, Pages, deploy from the `main` branch.
