# Anti-Gravity Fix 4 — 2×2 Gallery on Phone, Garden Lawn, Sufi Night, Music Auto-Plays on Open, Random Song Each Time

**For:** Ted — paste this into Anti-Gravity as the next prompt. Change ONLY what is listed here. Everything else in the build stays exactly as it is.

---

## Paste this into Anti-Gravity

> Make these five changes to the invitation. Change nothing else.
>
> ### Change 1 — Gallery: 2 photos per row on phones, like a 2×2 grid.
>
> On a phone the gallery currently shows the photos one after another, one big photo per row, so the guest has to scroll past each one. Change it so the gallery shows **2 photos per row on phones too** — all 4 photos as a 2×2 grid, exactly like the desktop layout. Make each photo smaller (about half the screen width, with a small gap between them) and give every photo the same shape (3:4 portrait, cropped with object-fit: cover) so the two columns line up neatly and all 4 photos are visible together without scrolling past each one. Do not change the photos themselves or their order.
>
> ### Change 2 — Haldi venue name is "Modern Garden Lawn", not "Gareen".
>
> The Haldi venue was spelled "Modern Gareen Lawn". The correct spelling is **"Modern Garden Lawn"**. Change it everywhere the Haldi venue appears: the Haldi event card, and the "Add to Calendar" link for Haldi (the location in that link must read "Modern Garden Lawn, Pethasur, Gorewada"). The Nikah venue (Shyam Garden Lawns) does not change.
>
> ### Change 3 — Rasm e Haldi is a Sufi Night.
>
> Write **"Sufi Night"** beside "Rasm e Haldi" wherever the Haldi event is named: on the Haldi event card the title must read **"Rasm e Haldi — Sufi Night"**, in the scratch-card reveal ("RASM E HALDI (SUFI NIGHT) — Friday, 1 January 2027, 8:00 PM onwards"), and in the Haldi "Add to Calendar" link (title and details must say "Rasm e Haldi (Sufi Night)"). Nothing else about the Haldi event changes — same date, same time, same venue, same dress code.
>
> ### Change 4 — The music starts automatically when the card is opened.
>
> This replaces the old rule that music only starts from the speaker button. The music must now **start playing by itself as soon as the guest opens the card** — that is, the moment the guest taps the seal / "Tap to Open" and the envelope opens. That tap is a click, so the browser allows the sound to play. The music must NOT start when the page first loads (before the envelope is opened) — only on the open tap.
>
> The round pale speaker button at the bottom-right stays, and it now works as a pause/play toggle: tapping it pauses the music, tapping it again resumes it. Its icon must show the current state (playing vs paused). The music plays at a gentle background level, about half volume.
>
> ### Change 5 — A different song plays every time the invitation is opened.
>
> There are now **3 songs** in the assets pack (`music/` folder). Every time the invitation is opened fresh or the page is refreshed, **pick one of the 3 songs at random** and play that one. The guest must be able to open the invitation again and hear a different song. The chosen song loops until the page is closed or refreshed — when it ends, it starts again from the beginning.
>
> The 3 songs are:
> - `song-a-alfaaz-trimmed.mp3` — "Alfaaz" by Alan Walker, 168 seconds. This is the trimmed version: the quiet 18-second intro has been cut, so it starts directly where the song starts. Do NOT use the untrimmed `song-a.mp3`.
> - `song-b.mp3` — 174 seconds.
> - `song-c.mp3` — 212 seconds (the new song).
>
> Do not give any song a title on the page — the files have no title tags. Do not use `song-a.mp3` (untrimmed) or `song-a-verse.mp3` (the old working file) anywhere.

---

## What changed (for Ted's reference)

- **Gallery on phone:** 2×2 grid now, photos smaller so two fit per row — no more one-after-another scrolling.
- **Venue corrected:** "Modern Garden Lawn" (Ted confirmed 27 Nov — the old "Gareen" spelling is gone everywhere, including the calendar link).
- **Sufi Night:** written beside Rasm e Haldi on the event card, in the scratch reveal, and in the Haldi calendar link.
- **Music:** starts by itself on the envelope-open tap (the tap is a click, so browsers allow it). Speaker button is now pause/play. The old "no autoplay ever" rule is replaced by this.
- **Songs:** 3 in rotation now — Alfaaz (trimmed to start at the verse, quiet 18s intro cut — verified: the first 18s were much quieter than the rest, and the trimmed file matches song-a from 18s onwards), song-b, and the new song you sent (converted from .m4a to mp3, 212s, leading silence trimmed). A random one plays on each fresh open.
- **Note:** the new song has no title in its file, so it is labelled song-c. Tell me its name if you want it named properly.
