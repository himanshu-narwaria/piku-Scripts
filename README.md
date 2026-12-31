# HeeraPadam script library

One page to read, verify and practise every HeeraPadam script: 232 scripts in three sections.

| Section | Numbers | What it holds |
| --- | --- | --- |
| **Kanha ki Duniya** | #221-#232 | The Radha-Krishna series, episodes 01-12. Read and verify them here. |
| **Our scripts** | #131-#220 | 90 HeeraPadam 10M originals |
| **Reference reels** | #01-#130 | 30 YouTube Shorts and 100 local reels, each with its original words and a 10M rewrite |

A number never changes. New scripts are added at the next number (#233, #234, ...).

## Open it

- **Best:** double-click `Open HeeraPadam Library.bat` in `00 Content Plan`. It opens the page at `http://127.0.0.1:4173`, where the YouTube Shorts play inside the page.
- **Without the launcher:** open `HeeraPadam - Video References.html` with the `videos/` folder beside it. Everything works except YouTube Shorts playing inside the page.

## Verify the Kanha episodes

1. Open **Kanha ki Duniya**. The overview shows progress, the three opening tunes and the fixed lines.
2. Open an episode that is ready and read it. The scripts are being rewritten as poems, one at a time; the ones marked "Old draft" have nothing to verify yet.
3. Press **Verified** (`V`), or **Needs a change** and write what should change.
4. When you're done, press **Copy my review** on the overview and send the text.

## Where marks are kept

Verified, shot, edited and hidden marks, notes and choices are saved in the browser you use. The launcher's page, the HTML file and the hosted site each keep their own.

- **To move them:** Menu > Share and sync > copy the link, or save and load the `.json` file.
- **To sync them by themselves:** connect storage to the Vercel project (Storage > Create Database > Upstash Redis), then redeploy. A private GitHub Gist also works, with `SYNC_GIST_ID` and `SYNC_GIST_TOKEN` as environment variables.

## Change the scripts

The Kanha episodes come from `Radha-Krishna Scripts/05_SCRIPTS_batch1.md`. Edit that file, then run this in `00 Content Plan`:

```
node tools/build_dashboard.js
```

It rebuilds `kanha.js`, `kanha-audio.js` and `HeeraPadam - Video References.html`. It stops with a message if the Hindi and Roman lines don't match, if a duration or word count is wrong, or if a poem isn't in couplets.

A rewritten episode carries a line like `- **Form:** poem, version 2 (2026-12-31 17:55)`. Marks made before that time no longer count, so give each rewrite a new time.

Run the command after any change to the page's own files too.

| File | What it is |
| --- | --- |
| `library.js` | Scripts #01-#220 |
| `kanha.js` | Scripts #221-#232, built from the document above |
| `kanha-audio.js` | The three tune previews. **Licensed music: never commit or host it** (it's in `.gitignore`). Without it, the page says the tunes play only on the computer that has them. |
| `app.js`, `styles.css`, `index.html` | The page |
| `api/state.js` | Sync, once storage is connected |
| `thumbs/` | Covers |

Videos live in `../videos/` as `<NN>_<id>.mp4`.

## Keyboard

| Key | Action |
| --- | --- |
| `/` | Search |
| `←` `→` | Previous or next script |
| `V` | Mark a Kanha episode verified |
| `F` | Practice mode (large text) |
| `R` | Both scripts, देवनागरी or Roman |
| `−` `+` | Smaller or larger text |
| `D` | Day or night colours |
| `H` | Hide or restore |
| `W` | Original words or 10M rewrite |
| `Space` | Play or pause the video |
| `J` `L` `S` | Back 3 seconds, loop, slow |
| `1` `2` `3` | Jump to hook, dip or turn (planned reels) |
| `T` | Show or hide timestamps |
| `Esc` | Close, or leave practice mode |
