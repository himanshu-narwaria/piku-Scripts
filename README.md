# HeeraPadam Content Plan & Script Library

Unified sequential catalog of **75** Hindi, Hinglish, and English references — **#01–#30** YouTube Shorts and **#31–#75** local H.264 + AAC Instagram Reels — including **20 full production briefs** across **Batch 1 (10 clips)** and **Batch 2 (10 clips)** with Hook/B&W Dip/Turn cues, Devanagari + Roman transcripts, and 7-card shoot & edit breakdowns.

## Sequential numbering rule

- Every video has one permanent sequence number (`#01`–`#75`) that never changes.
- All local video files live together inside one `videos/` folder named `<NN>_<id>.mp4` (`31_DcV1OHTNfOT.mp4` through `75_DgjY9LFsVc8.mp4`).
- Newly added videos always append at the next sequence number (`#76`, `#77`, …) in both `videos/` and `library.js`, and new batches automatically appear as filter tabs (`Batch 1`, `Batch 2`, `Batch 3`, …).

## Open the dashboard

- **Best for practicing all 75 videos inline (including YouTube Shorts `#01`–`#30`):** double-click `Open HeeraPadam Library.bat` in `00 Content Plan\` (starts a local loopback server on `http://127.0.0.1:4173` so YouTube inline embeds play without `file://` Error 153 and local Reels seek smoothly).
- **Offline for local Reels (`#31`–`#75`) & scripts:** open `HeeraPadam - Video References.html` directly (keep the `videos/` folder beside it), or open `piku-Scripts/index.html` with `library.js`, `styles.css`, `app.js`, and `thumbs/`.

- **Inline Practice Layout:** Video stays pinned beside the scrollable script on desktop (and can be pinned to top on mobile via **Pin**). Clicking the video poster, **Play inline**, or any transcript timestamp plays and jumps inline — never opening a new tab.
- **Practice Controls:** Built-in **Play/Pause**, **−3s** rewind, **0.75×** slow speed, **Loop**, and live active-line highlighting.
- **Planned / Batch 1 / Batch 2** tabs filter directly to each curated 10-clip production lineup with cue jump buttons, Why It Works notes, and Remotion/Premiere breakdowns (while preserving each video's permanent `#01`–`#75` sequence number).
- **Reels** tab shows all 45 local Instagram Reels (`#31`–`#75`) with local `<video>` playback (falling back to `../videos/` and inline Instagram embed if hosted without local MP4s), clickable timestamp seeking, and **Both / देवनागरी / Roman** transcript switching.
- **Newest-First & Latest Tab:** Opens sorted **Newest added (`75 → 01`)** by default with a **Latest** tab (`#61`–`#75`), a one-click **`75→1` / `1→75`** flip button, and a **Recently edited** sort option.
- **Shot / Edited** chips save your production progress (with timestamps) locally in the browser; click the header **shot** / **edited** counters (or the dynamic **Edited** / **Shot** tabs) to jump straight to recently marked clips.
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
| `F` | Toggle Practice mode (pinned video + big script) |
| `T` | Toggle timestamps |
| `R` | Cycle script (Both / देवनागरी / Roman) |
| `−` or `+` | Change text size |
| `?` | Show shortcuts |
| `Esc` | Close active panel or exit Practice mode |
