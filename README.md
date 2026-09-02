# Bright Path Community Fund — Volunteer Sign-Up Site (Demo)

A small nonprofit-style site where visitors browse events and sign up to
volunteer — inspired by nonprofit website work built during an internship.

> Personal portfolio rebuild using a fictional nonprofit and synthetic event
> data. No employer/client code or branding included. If your actual GANAS
> Tech nonprofit site is still live, ask your contact there for permission
> to link it directly as your "Live Demo" instead of using this one.

## Tech stack
Plain HTML, CSS, JavaScript (framework-free so it deploys instantly — swap
in React later if you want to match your resume's stack exactly)

## Run it locally
Just open `index.html` in a browser, or serve it:
```bash
npx serve .
```

## Deploy for free (get your live demo link)
**Option A — Netlify (drag and drop, easiest):**
1. Go to https://app.netlify.com/drop
2. Drag this folder in — you instantly get a live URL.

**Option B — GitHub Pages:**
1. Push this folder to a GitHub repo (see commands below).
2. In the repo: Settings → Pages → Deploy from branch `main`, folder `/root`.
3. Your site goes live at `https://YOUR_USERNAME.github.io/nonprofit-site`.

## Push to your own GitHub
```bash
cd nonprofit-site
git init
git add .
git commit -m "Initial commit: nonprofit volunteer sign-up demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/nonprofit-site.git
git push -u origin main
```
