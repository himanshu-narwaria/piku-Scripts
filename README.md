# HeeraPadam Content Plan & Script Library

Unified sequential catalog of **130** Hindi, Hinglish, and English references — **#01–#30** YouTube Shorts and **#31–#130** local H.264 + AAC Reels & clips — including **20 full production briefs** across **Batch 1 (10 clips)** and **Batch 2 (10 clips)** with Hook/B&W Dip/Turn cues, Devanagari + Roman transcripts, and 7-card shoot & edit breakdowns.

## Sequential numbering rule

- Every video has one permanent sequence number (`#01`–`#130`) that never changes.
- All local video files live together inside one `videos/` folder named `<NN>_<id>.mp4` (`31_DcV1OHTNfOT.mp4` through `130_De9vTwLPk2-.mp4`).
- Newly added videos always append at the next sequence number (`#131`, `#132`, …) in both `videos/` and `library.js`, and new batches automatically appear as filter tabs (`Batch 1`, `Batch 2`, `Batch 3`, …).

## Open the dashboard

- **Best for practicing all 130 videos inline (including YouTube Shorts `#01`–`#30`):** double-click `Open HeeraPadam Library.bat` in `00 Content Plan\` (starts a local loopback server on `http://127.0.0.1:4173` so YouTube inline embeds play without `file://` Error 153 and local videos seek smoothly).
- **Offline for local videos (`#31`–`#130`) & scripts:** open `HeeraPadam - Video References.html` directly (keep the `videos/` folder beside it), or open `piku-Scripts/index.html` with `library.js`, `styles.css`, `app.js`, and `thumbs/`.

- **Inline Practice Layout:** Video stays pinned beside the scrollable script on desktop (and can be pinned to top on mobile via **Pin**). Clicking the video poster, **Play inline**, or any transcript timestamp plays and jumps inline — never opening a new tab.
- **Practice Controls:** Built-in **Play/Pause**, **−3s** rewind, **0.75×** slow speed, **Loop**, and live active-line highlighting.
- **Planned / Batch 1 / Batch 2** tabs filter directly to each curated 10-clip production lineup with cue jump buttons, Why It Works notes, and Remotion/Premiere breakdowns (while preserving each video's permanent `#01`–`#130` sequence number).
- **Reels** tab shows all 100 local videos (`#31`–`#130`) with local `<video>` playback (falling back to `../videos/` and inline Instagram embed or local poster card if hosted without local MP4s), clickable timestamp seeking, and **Both / देवनागरी / Roman** transcript switching.
- **Newest-First & Latest Tab:** Opens sorted **Newest added (`130 → 01`)** by default with a **Latest** tab (`#109`–`#130`), a one-click **`130→1` / `1→130`** flip button, and a **Recently edited** sort option.
- **Hide / Restore & Live Sync:** Any user can click **Hide** (`H`) on a video they don't want to use — it moves out of `All` / `Latest` / `Reels` / `Planned` into a dedicated **Hidden** tab (with an instant **Undo** toast and **Restore** controls). Hidden, **Shot**, and **Edited** status sync automatically across devices via `/api/state`, with a built-in **Share** dialog for one-tap WhatsApp summary + `?sync=` links and JSON export/import.
- **Shot / Edited** chips save your production progress (with timestamps) and sync automatically; click the header **shot** / **edited** / **hidden** counters (or dynamic tabs) to jump straight to those clips.

## Enable Live Cross-Device Sync on Vercel

`/api/state` automatically syncs Hidden, Shot, and Edited state across every user and device (including the offline standalone HTML via CORS) as soon as one storage backend is connected in **Vercel → Project Settings**:

1. **Fastest (1-click, free):** In Vercel Dashboard → **Storage** → **Create Database** → **Upstash Redis** → connect to `piku-scripts` (injects `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` or `KV_REST_API_*` automatically) and redeploy.
2. **Alternative (Private GitHub Gist):** Add `SYNC_GIST_ID` and a gist-only `SYNC_GIST_TOKEN` in **Vercel → Environment Variables** and redeploy.

Until cloud storage is connected, the app runs seamlessly in **Local + Share Link** mode (`Copy WhatsApp summary & link`).
- **Series Spec** and **Selection Audit** dialogs summarize HeeraPadam's design tokens and batch selection notes.
- **Practice mode (`F`)** hides chrome and enlarges the transcript as a clean teleprompter while keeping the inline video pinned beside it.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `/` | Search |
| `←` or `→` | Previous or next video |
| `Space` | Play / pause inline video |
| `J` | Rewind 3 seconds (practice) |
| `S` / `L` | Toggle 0.75× slow speed / Loop |
| `1`, `2`, `3` | Jump to Hook / B&W Dip / Turn (Next 10) |
| `H` | Hide or restore current video |
| `F` | Toggle Practice mode (pinned video + big script) |
| `T` | Toggle timestamps |
| `R` | Cycle script (Both / देवनागरी / Roman) |
| `−` or `+` | Change text size |
| `?` | Show shortcuts |
| `Esc` | Close active panel or exit Practice mode |
