# መልክእ Memory Garden v4.8

A static, mobile-first app for practicing መልክእ. The package includes its offline scanner and needs no account, server-side application, npm install or build step.

## Changelog

- Home keeps the existing study navigation, colors and cards. A pixel garden adds three selectable guides and three challenges for each collection. Ratings earn XP, and daily flowers grow from real study and ordering records.
- My collections can now read PDFs, camera photos and groups of images. Review the result and correct openings before saving. A new text format splits verses at lines beginning with ሰላም.
- Daily goals include an optional local practice time, device notifications where supported and a calendar download for closed-app reminders.
- Guided Memorization still has Read, Cloze, Opening and Recite. The Opening flashcard now returns to its front when you go back a verse. The Previous icons also point left.
- The service worker uses `memory-garden-v4-8` and caches the local scanner assets. The v4 collection, review, backup and audio formats are unchanged.

## Install or update on GitHub Pages

1. In your existing app, open **My collections → Complete archive ZIP** before an update. Store that personal backup privately.
2. Unzip the release. Upload the contents at the root of the existing Pages source folder. Include `.nojekyll`, `index.html`, `sw.js`, `manifest.webmanifest`, `icons/` and **the entire `vendor/` directory**. Preserve the directory layout.
3. For a new repository, use **Settings → Pages → Deploy from a branch**, choose the branch and root folder, and save.
4. Open the same Pages URL online in your usual browser. Leave the page open while it caches the scanner, then reload. A previous service worker may still show the older version on the first visit.
5. To check offline availability, try a short scan online first, then reload and practice with the network off. If a scanner file was interrupted, reconnect and try the scan again.

The separate testing HTML embeds its own scanner. Use it in a full browser with JavaScript enabled. Its storage may be separate from the published app. Installation and service-worker caching belong to the GitHub Pages package. Opening the package's `index.html` directly from a file manager can block its separate worker modules.

## Import a PDF or photograph

1. On a phone, open **More → My collections → Scan PDF or images**. On a larger screen use **My collections** in the sidebar.
2. Pick a single PDF or one or more photos. **Take photo** requests the rear camera on compatible phones. JPG and PNG are good choices. Other formats depend on the device's image decoder.
3. Choose the PDF page range. Auto uses readable embedded text first, then OCR on image pages. Choose **Scan every page with OCR** if a PDF has unusable text, a partial text layer or only a heading above a scan.
4. Choose **Ethiopic script · Amharic model** for printed Geʽez, or English. Tap **Read text**. Pages run one at a time. For large books start with a small range.
5. Proofread the results, especially similar letters, headings, ፡, ። and line breaks. The Amharic model can make errors in Geʽez. Photographs work best when the page is straight, clear and well lit. Handwriting and ornate fonts are less reliable.
6. Select the text format. You can separate verses by a blank line, use numbered verses, start each verse with ሰላም or provide explicit `opening | complete text` pairs. Manual line breaks work best with the blank-line, numbered or ሰላም options.
7. Choose **Preview parsed verses** and correct each inferred opening. **Save collection** creates a new collection. Existing collections are kept. The existing limit is 500 verses per collection.

The app reads the files locally. The saved collection contains the text and openings. Source photos and PDFs are never included in the study database or personal backups. Keep your original documents separately.

## Reminders

Open **Home → Today's rhythm → Reminder** or **More → Daily goals & reminders**. Enable the daily reminder, select a local time and save. The optional system alert asks for permission only when selected and saved.

An active app can display the in-app reminder once per local day. A suspended tab can miss the time. A five-minute grace period covers short interruptions. For an alert while Memory Garden is closed, choose **Download calendar reminder**, import the .ics event into your calendar, and confirm that the daily alert is enabled. The event uses the selected local time. Edit or remove this calendar event separately if you change your plans.

## Garden rules

- **Guides** lets you choose Selam, Kero or Lomi. The guide is cosmetic.
- Every rating earns 10 XP including Again. Each 100 XP adds a level. Existing rated verses already count. Repeatedly revealing a flashcard earns no XP.
- Rate three different verses, rate one verse twice, and finish a grid challenge to grow all three flowers. Shorter collections use their actual verse count. Challenge buttons open the relevant study view. The timer waits for Start.
- Flowers renew each local day for each collection. Levels come from the collection's saved rating counts. Deleting or resetting those counts also changes the level.
- The grid still ranks attempts by fewer reveals, then shorter time. Existing daily goals and streaks still cover all collections.

## Data and v4.7 inspection notes

- The original package contains 64 openings and the first 10 complete verses of መልክአ ማርያም. The remaining backs display a missing-text message until complete text is added.
- Inline CSS and JavaScript in `index.html` render the views. Shared click, change, input and submit handlers route actions. The manifest and service worker support installation and offline use.
- The main localStorage key remains `melkea-memory-garden-v4`, including its fallback for `melkea-memory-garden-v1`. Audio blobs remain in `melkea-audio-v4`, store `files`. The new guide and reminder choices are separate local preferences and stay on this device. Archives continue to carry the ratings and challenge runs used to calculate progress.
- v4.7 supports pasted and TXT imports. Its individual text export is JSON. The complete ZIP also includes available recordings. Use the app's original uncompressed archive to restore.
- In the existing editor, changing the wording, order or number of openings can reset review statistics and remove links to recordings. Back up first. Keep the openings unchanged when adding missing complete text. Avoid switching verses or collections during recording.
- Moving to a different browser or origin can give you separate storage. Avoid clearing site storage before exporting a complete archive.

## Bundled scanner components

- [PDF.js 5.6.205](https://github.com/mozilla/pdf.js) supplies local PDF extraction and rendering. The legacy ES modules are distributed with .js extensions for static hosting. Fonts, image decoders and notices are in `vendor/pdf/`.
- [Tesseract.js and Tesseract.js Core 7.0.0](https://github.com/naptha/tesseract.js) run OCR in a local worker. This package uses the portable LSTM WebAssembly core.
- [Tesseract tessdata_fast](https://github.com/tesseract-ocr/tessdata_fast) supplies the Amharic and English models. The models are compressed locally for distribution. License notices are under `vendor/ocr/`.
- The separate testing HTML embeds these components as data blocks. Its worker uses the model's language code when initializing from in-memory data.

## Verification scope

Automated JavaScript and DOM tests exercised the study and challenge flows, navigation, simulated clock and storage, editable image and PDF imports, calendar parsing, and synthetic archive restoration with an audio file. The scanner ran on locally generated printed samples. The app and scanner cache paths were checked using a service-worker test harness. Live GitHub Pages installation, physical phones, microphone capture, camera capture and operating-system delivery of notifications still require device testing.
