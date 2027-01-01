# cookfair.me

Plain HTML, CSS and a little JavaScript. There is nothing to install or build.

## First: copy your images

Double-click `download-images.cmd` while the Squarespace site is still live. It fills
`images/`, `favicon.ico` and the resume in `s/`, and saves full-size copies in `originals/`.
Git ignores `originals/`, so back that folder up somewhere else.

## Edit

- `index.html`: the whole site. Each project is a `<section>`, and each `class="row"` holds
  one image (full width) or several (side by side, matched in height).
  For a new image, set `--ratio` to its width divided by its height.
- `css/style.css`: fonts, colors and spacing are at the top.
- Light or dark: `data-theme` on line 2 of `index.html` sets what new visitors see. The sidebar
  toggle switches it, and the browser remembers the choice.
- The project folders, such as `pubg-drone/`, only forward old links to the home page.

Open `index.html` in a browser to preview. YouTube videos may refuse to play that way;
they need a web address, so check them on the GitHub address below.

## Publish on GitHub Pages

1. Create a repository and push this folder to it. On a free account it must be public.
2. In the repository: Settings > Pages > Deploy from a branch > `main` and `/ (root)`.
3. Check the site at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

## Move the domain (only after step 3 looks right)

1. In Settings > Pages, set the custom domain to `www.cookfair.me`.
2. In Squarespace's DNS settings for cookfair.me, remove only the Squarespace website records.
   Leave MX and TXT records alone, because they can run email.
3. Add a `CNAME` record: host `www`, value `YOUR-USERNAME.github.io`.
4. Add four `A` records for host `@`: `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`.
5. When GitHub's check passes, turn on Enforce HTTPS.
6. Cancel the Squarespace website plan, and keep the domain subscription.
