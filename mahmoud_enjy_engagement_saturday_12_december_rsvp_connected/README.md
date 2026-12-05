# Mahmoud & Enjy — Engagement Invitation

A mobile-first, minimalist engagement invitation website.

## Included
- Animated envelope opening
- Countdown to 12 December 2026, 8:00 PM Cairo time
- Event details and smart-casual dress code
- Google Maps directions link supplied by the hosts
- RSVP form, ready to connect to Google Sheets
- Optional background music control
- Add-to-calendar link

## Preview locally
Open `index.html` in a browser. For best results, run a simple local web server from this folder:
- Python: `python -m http.server 8000`
- Then open `http://localhost:8000`

## Activate Google Sheets RSVP
1. Create a Google Sheet.
2. Open **Extensions → Apps Script**.
3. Copy the contents of `google-apps-script.gs` into the editor and save.
4. Choose **Deploy → New deployment → Web app**.
5. Set **Execute as: Me** and **Who has access: Anyone**. Deploy and authorize.
6. Copy the Web app URL.
7. Open `script.js` and paste the URL into `RSVP_ENDPOINT`.
8. Publish the updated website and test one RSVP.

The website uses a `no-cors` browser submission. The form displays a success message after sending; verify the test row appears in your Sheet before sharing the invitation widely.

## Add music later
1. Add an audio file you have permission to use at `assets/music.mp3`.
2. In `script.js`, change `const MUSIC_FILE = "";` to `const MUSIC_FILE = "assets/music.mp3";`.
3. Republish. Guests must tap the music control; browsers generally block autoplay.

## Publish for free
### GitHub Pages
1. Create a GitHub repository.
2. Upload the contents of this folder (not the ZIP itself).
3. In repository Settings → Pages, select deploy from the `main` branch and `/ (root)`.
4. Save; GitHub will provide a public URL.

### Netlify
Drag the extracted folder into Netlify's manual deploy area. Netlify will publish it and provide a public URL.

## Event settings
- Couple: Mahmoud & Enjy
- Date: Saturday, 12 December 2026
- Time: 8:00 PM (Africa/Cairo, UTC+02:00)
- Venue: https://maps.app.goo.gl/Si3zUKyg1w1UVFXs8
- Dress code: Smart casual
- Music: not selected yet


## Updated venue details
- Venue: # SASS Restaurant / Bar
- Address: Imperial Boat, Zamalek, Cairo, Egypt
- Minimum spend: EGP 1,200 per person

## Google Sheets RSVP connection
1. Create a Google Sheet.
2. From that Sheet, open Extensions > Apps Script.
3. Replace the editor contents with `google-apps-script.gs` and save.
4. Deploy > New deployment > Web app. Set Execute as: Me; Who has access: Anyone. Deploy and authorize.
5. Copy the Web app URL ending in `/exec`.
6. Paste it into `RSVP_ENDPOINT` in `script.js`, replacing the empty string.
7. Redeploy the website and submit a test RSVP. Confirm a new row appears in the Sheet before sharing the link.

The website submits URL-encoded form data. Because it uses browser `no-cors` mode, the page cannot inspect the Apps Script response; verify the test row directly in the Sheet.

## Add background music
1. Download an MP3 you have permission to use. Suggested: jazzy instrumental track of your choice: https://pixabay.com/music/wedding-love-romantic-640317/
2. Rename the downloaded file to `music.mp3`.
3. Put it in the `assets` folder (the exact path must be `assets/music.mp3`).
4. The updated `script.js` already points to that path.
5. Redeploy the website. Guests must tap the music control to start playback; browsers block reliable autoplay.
