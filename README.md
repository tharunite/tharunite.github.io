# tharunite.github.io

A one-page build log. Two files, no framework, no build step:

    index.html
    styles.css        layout, colours, and the two typefaces embedded as data URIs

Open `index.html` in a browser to see it.

## Publishing on GitHub Pages

1. Create a **public** repo named exactly `tharunite.github.io`.
2. Put `index.html` and `styles.css` in the root of the repo.
3. Settings, then Pages. Under "Build and deployment", set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. Wait a minute or two. The site is live at `https://tharunite.github.io`.

Nothing to install, nothing to run.

## Adding a log entry

The log is the part that keeps the page alive, so it should be the first thing you update.

Open `index.html`, find `<ol class="log">`, and copy one `<li class="entry">` block. Put the copy at the top of the list and change three things: the date, the title and the text.

    <li class="entry">
      <p class="when"><time datetime="2026-12-20">20 Dec 2026</time></p>
      <div class="what">
        <h3>What happened, in a few words</h3>
        <p>One short paragraph. What you did, and why it mattered.</p>
      </div>
    </li>

Keep the `datetime` attribute as `YYYY-MM-DD`. The first entry in the list also carries `class="entry lead"`, which sets it slightly larger; move that class to the new top entry.

## Editing other sections

- `#now`: the card about what you are working on, including the three numbers in `<ul class="stats">`.
- `#built`: one `<article class="item">` per project. Copy a block to add another.
- `#thinking`: the numbered principles.
- `#code`: the GitHub repo list.
- Colours and type are at the top of `styles.css` under `:root`. The long `@font-face` blocks at the very top are the typefaces themselves, encoded; leave them alone and edit below them.

## Local preview

Open the file directly, or serve it:

    python3 -m http.server 8000

Then visit http://localhost:8000
