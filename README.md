# NexForce AI — Website

A fast, animated single-page portfolio site. Pure HTML/CSS/JS — **no build step, no dependencies.**

## Preview it locally
Just double-click `index.html`, or serve it (better for testing):

```bash
# Python (already on most machines)
python -m http.server 8000
# then open http://localhost:8000
```

## Files
| File | What it is |
|------|------------|
| `index.html` | Page content & structure |
| `styles.css` | All styling & animations |
| `script.js` | Scroll reveal, nav, counters, mouse spotlight, card tilt |

## Make it yours (quick edits in `index.html`)
- **Your name / bio** → the About section (`[Your Name]` placeholder).
- **Email** → search for `hello@nexforceai.com` and replace (appears in the Contact link).
- **Social links** → the `#` hrefs in the Contact `contact__socials` and footer.
- **Projects** → the three `.project` blocks (title, category, description, link).
- **Stats** → `data-count` values in the hero.
- **Colors** → `:root` variables at the top of `styles.css` (`--accent`, `--accent-2`, `--grad`).

## Deploy to Vercel (free)
1. Create a **GitHub repo** and push these files.
2. Go to **vercel.com** → sign in with GitHub → **Add New → Project** → import the repo.
3. Framework preset: **Other** (it's static). Click **Deploy**. You'll get a live URL in ~1 min.
4. **Project → Settings → Domains** → add `nexforceai.com` and `www.nexforceai.com`.
   Vercel shows the exact DNS records — add those in your **Squarespace** domain's DNS settings.
   ⚠️ Do **not** remove existing **MX / TXT** records — those keep your Google Workspace email working.

## Push to GitHub (first time)
```bash
cd nexforceai-website
git init
git add .
git commit -m "Initial NexForce AI website"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```
