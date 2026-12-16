# Yomi Fallback App

A self-contained browser app that generates the daily **Mishnah Yomi** and **Kitzur Shulchan Aruch Yomi** posts — a manual fallback if the nightly automation ever fails.

## How to use it

1. Download `yomi-fallback.html` (use the **Download raw file** button on the file's page).
2. Open the file in any browser — phone or computer. No install, no sign-in.
3. Pick a date (or use Today / Tomorrow), check the shiurim you have, and tap **Generate**.
4. Use **Copy** to paste the post into WhatsApp, or **Download .txt** to save it as a file.
5. Under the post, **audio buttons** appear in shiur order. Tap each one to get that rabbi's shiur for the day, then attach the files in WhatsApp in the same order.

The app needs an internet connection when generating: the calendars are built into the file, but the texts are fetched live from Sefaria and dates are converted via Hebcal.

## What's inside

- **Mishnah Yomi tab** — morning post + evening reminder in the exact nightly format, including the Erev Shabbos variant (Friday itself gets no reminder), cross-perek and cross-masechta days, and a manual override (pick any masechta / perek / mishnah range) for catch-up posts.
- **Kitzur Shulchan Aruch Yomi tab** — morning post + reminder, Translator's Note handling, footnotes stripped, month-length splits/merges handled the same way as the nightly job, and a manual override that can span simanim.
- Shiur lists are checkboxes: uncheck a rabbi who has no shiur that day and the numbered list renumbers itself.
- **Audio buttons** under each generated post, in shiur order, following the checkboxes. The app holds no audio — every button is a link:
  - **Bankier** and **Sova** buttons open the exact audio file for the day (Sova's index is built into the file; month-length split/merged days are handled, and a smaller Drive-folder backup link sits under Sova's button).
  - **Reznik, Lebowitz, Wiener, Elefant** buttons open that rabbi's OU Torah series page — pick the day's episode there.
  - **Rosenblatt** and **Friedman** buttons open Drive folders. Those two only work for the Drive owner; anyone else will hit a Google sign-in wall.

## Notes

- In manual-override mode, exact-file buttons appear only when the chosen range exactly matches a known recording; otherwise you get the series/folder links. The app never invents a link.
- Everything runs in the browser; nothing is uploaded or tracked.
