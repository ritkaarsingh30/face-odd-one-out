# Spot the odd one out: face consistency test

A small game for testing whether an AI personality keeps the same face across tools.
Each round shows 4 photos: 3 of one personality (made with the reference sheet) and
1 lookalike (made from the same text description, without the sheet). Players tap the
one who is a different person. Every answer goes to a Google Sheet.

No build step, no framework: plain HTML, CSS and JavaScript.

## Files

| File | What it does |
|---|---|
| `index.html` | The three screens: intro, round, thanks |
| `style.css` | Phone-first layout, 2 x 2 photo grid |
| `config.js` | **The only file you edit:** Sheet URL and the list of rounds |
| `game.js` | Shuffles rounds and photo positions, times each pick, sends answers |
| `apps-script/Code.gs` | Paste into the Google Sheet; receives answers and adds rows |
| `tools/prep_images.py` | Crops photos to the same square size and strips metadata |
| `tools/score.py` | Turns the downloaded Answers CSV into a score per personality |
| `images/<name>/` | `1.jpg`, `2.jpg`, `3.jpg` (same person) and `lookalike.jpg` |

## What gets recorded (one row per round)

`received_at, player_id, player_name, round_no, personality, picked_image,
picked_position, lookalike_position, correct, unsure, time_ms, device`

Answers are sent after every round, so a friend who quits halfway still counts.

## Setup

### 1. Add the real photos

The `images/` folders hold labelled placeholders so the game runs now.
Replace them before you share the link (see `IMAGES.md` for which photo goes where).

```bash
pip install pillow
python tools/prep_images.py raw/kaveri images/kaveri
```

Name the raw files `1`, `2`, `3` and `lookalike` (any of jpg, png, webp).

### 2. Connect the Google Sheet

1. Open the answers Sheet, then **Extensions > Apps Script**.
2. Delete what's there, paste in `apps-script/Code.gs`, and save.
3. **Deploy > New deployment**, type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Approve the permission prompt (it asks to edit your spreadsheets).
5. Copy the **Web app URL** and paste it into `SHEET_URL` in `config.js`.

If you change `Code.gs` later, use **Deploy > Manage deployments > Edit > New version**,
or the URL keeps running the old code.

### 3. Try it locally

```bash
python -m http.server 8000
```

Open http://localhost:8000, play once, and check a row per round appears in the Sheet.

### 4. Deploy

**Vercel (works with a private repo, free):** vercel.com > Add New > Project >
import this repo > Framework preset: Other > Deploy. Every push redeploys.

**GitHub Pages:** needs the repo to be public on a free GitHub plan.
Settings > Pages > Deploy from branch > `main` / root.

Either way the photos on the live site can be opened by anyone with the link.

## Reading the results

Download the Answers tab as CSV, then:

```bash
python tools/score.py answers.csv
```

- **Spotted well above 25%** (chance): the 3 sheet images read as one person. Good.
- **Near 25%, or lots of "unsure":** players can't separate the personality from a
  lookalike, so the face isn't distinctive or isn't holding.
- **One `same` image picked often by mistake** (check `picked_image`): that image
  drifted, so that tool or scene is the weak spot.

Keep all 4 photos in a round similar in framing and size, and make the lookalike in one
of the same tools. Otherwise players may spot the odd one by style instead of face.
