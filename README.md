# A Thousand Little Moments

A private website for Shehina, from Al Ameen. It is plain HTML, CSS and JavaScript.
There is no build step. Open `index.html`, or upload the whole folder to any static host.

## Files

```
index.html          the whole page, section by section
css/styles.css      all styling
js/config.js        photographs and music  ← edit this one most
js/main.js          interactions (timeline, letter, gallery, clock, music)
images/             your photographs
audio/              our song
robots.txt          keeps the site out of search engines
```

## Add a photograph

1. Put the file in `images/`.
2. Open `js/config.js` and point the entry at it.

The two missing photographs are already named in the page:

| Where | Put your file at | Key in `js/config.js` |
| --- | --- | --- |
| School send-off (chapter 3) | `images/sendoff-photo.jpg` | `sendoff-photo` |
| Tenth standard school tour (chapter 5) | `images/tenth-standard.jpg` | `zoo-photo` |

The three meeting photographs are in place:

`images/meeting-01.webp`, `images/meeting-02.webp`, `images/meeting-03.webp`

Until a file exists, the page shows a labelled placeholder with the exact path.
It never shows a fake photograph.

To add more photographs, add a line to `gallery` in `js/config.js`:

```js
{ src: "images/our-memory-04.jpg", alt: "Us", caption: "That evening." }
```

Every gallery photograph is cropped to the same shape, so the grid stays tidy.

## The counter

The first screen shows a live count of days, hours, minutes and seconds since
08 March 2022. It reads `startDate` in `js/config.js`. Change that line only if
the date changes; the format is `"2022-03-08T00:00:00+05:30"`.

## Add the song

Put the file at `audio/our-song.mp3`. The music starts on its own when the page opens.
Most browsers block sound until the visitor taps the page, so in that case it starts
silent and the sound turns on at the first tap, key press or touch.
The bars button at the top right pauses and restarts the song.
To use another file name, change `music.src` in `js/config.js`.

## Nothing was invented

Only these real details are used: the names, 07 and 08 March 2022, the school years,
the separation, the letter, the 5 PM calls, the tenth standard tour, the two colleges,
the nursing college problem, and the meetings. The beach has no photograph, so it uses
a drawn evening scene instead.

## Push to GitHub

The folder is ready to push. Run these lines inside this folder:

```
git add .
git commit -m "A Thousand Little Moments"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

To show it online with GitHub Pages: open the repository, then Settings → Pages,
choose branch `main` and folder `/ (root)`, and save. The link looks like
`https://USERNAME.github.io/REPO/`.

The page has `noindex` and `robots.txt` blocks so search engines skip it.
Anyone with the link can still open it, so share the link quietly.

## Deploy

Upload the folder as it is to Netlify, Vercel, GitHub Pages or any static host.

## Local preview

```
python -m http.server 8000
```

Then open `http://127.0.0.1:8000`.
