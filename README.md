# Stella & Ugochukwu wedding invitation: how to run it

Plain-English guide. You do not need to be a developer.

## 1. What is in the folder

| File | What it is |
|---|---|
| `index.html` | The invitation page. |
| `styles.css` | Colours and layout. The colours are at the very top. |
| `script.js` | **All your wording and settings are in the CONFIG block at the top.** |
| `checkin.html` | The page your team uses on the day to scan guest QR passes. |
| `google-apps-script.gs` | Code you paste into Google Sheets to collect RSVPs. |
| `assets/` | Photos, florals, music, icons and the link-preview picture. |

## 2. Things still to fill in or confirm

Open `script.js` and search for these.

1. **Hosting address** (4 places in `index.html`): search for `YOUR-SITE-ADDRESS` and replace every one with your real address, ending with `/`. Example: `https://yourname.github.io/wedding/`. Until you do, WhatsApp will not show the envelope picture.
2. **Ceremony map pin**: `venues[0].mapQuery` is a best guess. Paste the exact address text from Google Maps, or paste a full Google Maps link into `mapsUrl`.
3. **Reception**: now set to the same compound as the ceremony (`venues[1]`). Add a `time` if you want one shown.
4. **Bank details**: `gifts.bank` (bank, account name, account number). The bank card is hidden until the account number is filled.
5. **Father of the Day**: `fatherOfTheDay.names` (and role). Hidden while empty.
   **Chairman of Ceremony**: `chairman.names`. Shows "To be announced" until filled.
6. **Story intro and closing line**: `story.intro` and `story.closing` are short drafts. Replace with your own words.
7. **G.O.C WhatsApp**: set to 2348027134537 (FAQ button and the vendor row).
8. **RSVP endpoint**: already set in `rsvp.endpoint`; redeploy a New version after any script change (section 4).
9. **Staff key**: inside `google-apps-script.gs`, change `STAFF_KEY`.
10. **Music**: see section 7.

## 3. Editing words, colours and photos

* Everything written on the site is inside `const CONFIG = { ... }` at the top of `script.js`. Change the text between the quote marks and save.
* Colours: top of `styles.css` (`--main`, `--accent`, `--champagne`, `--peach`). The colour circles use `CONFIG.colors`.
* Photos live in `assets/photos/`. Hero slides are `hero-1/2/3.webp`. Gallery photos are `photo-01.webp` with a small copy `photo-01-sm.webp`. To replace one, save a WebP with the same name (about 900 to 1300 px wide for the big one, about 520 px for the `-sm` copy) and keep the shape the same, or update `w` and `h` in CONFIG.
* The picture that slides out of the envelope is `assets/envelope-card.webp` (about 720 x 840).

## 4. RSVP, QR passes and the Google Sheet

1. Create a new Google Sheet.
2. **Extensions > Apps Script**. Delete the sample code and paste all of `google-apps-script.gs`.
3. Change `STAFF_KEY` to your own private word.
4. **Deploy > New deployment > Web app**. Execute as **Me**. Who has access: **Anyone**. Authorise when asked.
5. Copy the Web app URL into `rsvp.endpoint` in `script.js`.
6. Open your live site, send a real RSVP, and check a row appears in the `RSVPs` tab.
7. After any change to the script: **Deploy > Manage deployments > Edit > New version**.

**How the QR pass works.** A guest who accepts gets a personal QR code and a short code like `AU27-7K3M-9Q2X`. The same code is saved in the sheet (column "Ticket ID"). They can save the pass as an image or screenshot it. If a guest changes their reply from the same phone, their pass stays the same and their row is updated.

**On the wedding day.** Give one or two team members the link `https://YOUR-ADDRESS/checkin.html`. They scan a guest's QR with the normal phone camera, which opens the check-in page. They enter the staff key once, see the guest name and number admitted, and tap **Mark as arrived**. The sheet records the time, and a second scan shows "Already checked in". On Android Chrome there is also a "Scan with camera" button. If the internet is poor, search the code in the sheet (Ctrl+F).

## 5. Link preview (WhatsApp, Facebook)

* Preview picture: `assets/og-image-2.jpg` (1200 x 630). Replace `YOUR-SITE-ADDRESS` first (section 2).
* WhatsApp keeps old previews. To refresh, rename the file (for example `og-image-3.jpg`) and update the two image lines in `index.html`, or share the link with `?v=2` on the end. For Facebook use the Sharing Debugger and press **Scrape Again**.

## 6. Personal guest links

Add `?guest=Name` to your link: it greets "Dear Name" on the envelope and card, and pre-fills the RSVP name. Spaces become `%20` and `&` becomes `%26`. Example: `https://YOUR-ADDRESS/?guest=Aunty%20Ngozi`.
Add `?nointro` to skip the envelope (for testing).

## 7. Music

`assets/music.mp3` is the file you sent ("I Need You"), compressed to about 1.5 MB. It starts when a guest taps the seal and can be muted with the speaker button. **Copyright note:** it is a commercial recording. Public websites can be flagged for using music without a licence, so consider an instrumental you have rights to. To replace it, compress a new file with:

`ffmpeg -i yourfile.m4a -vn -ac 2 -b:a 48k assets/music.mp3`

## 8. Free hosting

* **GitHub Pages**: create a repository, upload everything in this folder, then Settings > Pages > Branch `main`, folder `/ (root)`.
* **Netlify**: drag and drop the whole folder onto app.netlify.com/drop.
* **Vercel**: import the folder or repository; no build settings are needed.

**Own domain:** in your domain provider add the A or CNAME records your host shows, then repeat step 1 of section 2 with the new address and rename the preview picture (section 5).

## 9. Before sending to guests

Live RSVP test appears in the sheet. Check-in page scans a test pass. Facebook Debugger shows the envelope. Open on a real iPhone (Safari), an Android phone (Chrome) and a laptop.
