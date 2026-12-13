# Personal Academic Website — Template (Mahmudur Rahman Sabab)

Same design as Rupok's site: About, Publications, Research, Awards, Project,
Hobbies, Certifications, CV. Plain HTML/CSS/JS — no tools or frameworks needed.

## 1. Preview
Double-click `index.html` (or run `python -m http.server` and open http://localhost:8000).

## 2. Edit content — mostly just `data.js`
Every section already has ONE demo item. Replace it with real info, and
copy/paste the `{ ... },` block to add more items.

| In data.js            | Controls                                                       |
|-----------------------|----------------------------------------------------------------|
| DATA_PERSONAL         | Name, photo, bio, contact, social icons, carousel, header      |
| DATA_NEWS             | News table (About page)                                        |
| DATA_PUBLICATIONS     | Publications page (+ About page if `featured: true`)           |
| DATA_RESEARCH         | Research cards, interests, timeline, collaborators, tools      |
| DATA_AWARDS           | Awards page                                                    |
| DATA_PROJECTS         | Project page                                                   |
| DATA_CERTS            | Certifications page                                            |
| DATA_CV               | Education & skills (CV page)                                   |

`hobbies.html` is plain HTML — edit the text there directly.

## 3. Images
Put images in `images/` and use the same file names in `data.js`
(missing images show a grey "Add image" box instead of breaking the page).

## 4. Publish free with GitHub Pages
1. Create a repo named `your-username.github.io` and upload everything (keep the `images` folder).
2. Settings → Pages → Source: `main` branch → Save.
3. Live at https://your-username.github.io

## Tips
- Add a News line whenever something happens (submission, acceptance, award).
- When a paper is published, update `badge` + `venue` in DATA_PUBLICATIONS
  and the status in DATA_RESEARCH.
- Accent colour: search & replace `#b7472a` in `styles.css`.
- Menu items live in `common.js`.
