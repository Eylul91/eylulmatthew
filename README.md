# Matthew & Eylül: Wedding Website

A single-page wedding website built with plain **HTML, CSS and JavaScript**, designed in the style of a modern editorial wedding site: warm cream paper, bold spaced capitals, thin red script accents, photos on a beige "mat", using the red from your save-the-date card. There is no framework, no build step and no server. It is designed to be hosted for free on **GitHub Pages**.

```
wedding-website/
├── index.html      ← all the words and page structure (edit most things here)
├── styles.css      ← colours, fonts and layout
├── script.js       ← mobile menu and small helpers
├── README.md       ← this guide
└── images/
    ├── favicon.svg                ← small browser-tab icon (placeholder)
    ├── hero.jpg       ← big landscape photo under the names
    ├── event-friday.jpg              ← Friday welcome drinks photo
    ├── event-ceremony.jpg         ← Islington Town Hall photo
    ├── event-drinks.jpg           ← Saturday drinks photo
    ├── event-dinner.jpg           ← The Duke Organic photo
    ├── rsvp-band.jpg  ← black-and-white photo behind the RSVP button
    └── og-placeholder.jpg         ← preview image when the link is shared on WhatsApp etc.
```

---

## 0. Read this first: free-plan limits and warnings

This site is built to stay comfortably inside the **free** plans. There are four things to know.

### GitHub Pages (free plan)

GitHub's published limits (checked December 2026 at <https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits>):

| Limit | GitHub's figure | This site |
|---|---|---|
| Published site size | 1 GB maximum | **about 0.25 MB** now, about 2 MB with real photos |
| Repository size | 1 GB recommended | tiny |
| Bandwidth | 100 GB per month (soft limit) | see estimate below |
| Builds | 10 per hour (soft limit) | only an issue if you push many times in an hour |

**Bandwidth estimate for 90-95 guests:** a full page load with your real photos is roughly 2 MB. Even if every guest visited 10 times, that is about 1.9 GB per month, around **2% of the 100 GB allowance**. You are very unlikely to get near the limit.

**What could push you over (so avoid it):**
- Large photos. Keep each image **under about 300 KB** (see section 4).
- Video files or big PDFs. Link to YouTube/Vimeo instead of uploading them.
- Pushing ("publishing") changes more than about 10 times in an hour.

**GitHub does not show a live bandwidth meter for Pages.** I cannot set up an automatic alert for you. If you ever exceed a limit, GitHub says it may email you or temporarily be unable to serve the site. To check your own size at any time, run these in the project folder:

```bash
du -sh .                                   # total size of the project (should stay far below 1 GB)
find images -type f -size +300k            # lists any image over 300 KB (ideally prints nothing)
```

**Important: GitHub Pages on the free plan needs a PUBLIC repository.** As far as I know, Pages for private repositories requires a paid GitHub plan, so please confirm this in your own GitHub settings. This matters:
- Anyone can read your repository's files, including all text on the site.
- **Never put guest names, emails, dietary details or any other private data in the repository.** RSVPs are *not* stored in the repo (see below).
- The site address is not secret. The `noindex` tag in `index.html` asks search engines not to list it, but anyone with the link can open it. Share the link only with guests.

### RSVP form

RSVPs go through your own Google Form (linked from the "RSVP here" buttons), so the site has no form limits to plan around. See section 5.

## 1. How to preview the site on your computer

**Easiest:** double-click `index.html`. It opens in your browser. (The RSVP form will say it isn't connected until you set it up, which is correct.)

**Better (behaves like the real website):** open a terminal in the project folder and run one of these:

```bash
python3 -m http.server 8000      # if you have Python
npx serve .                      # if you have Node (optional; nothing in the site needs Node)
```

Then visit <http://localhost:8000>. Press `Ctrl + C` in the terminal to stop it.

Editors such as **VS Code** (free) make this easier. The "Live Server" extension reloads the page every time you save.

---

## 2. Replacing placeholder text

**Already filled in from your save-the-date card:** *April 24, 2027*, *Ceremony & Celebration* and *Islington, London*. Search for `April 24, 2027` or `Islington` if you ever need to change them (the date also appears in `<time datetime="2027-04-24">` in the hero). All remaining placeholders look like `[THIS]` so they are easy to find. In your editor use **Find and Replace across the file** (VS Code: `Ctrl/Cmd + Shift + H`).

| Search for | Replace with | Appears in |
|---|---|---|
| `[VENUE NAME]` | the venue's name | venue section, schedule, directions |
| `[STREET ADDRESS]`, `[POSTCODE]` | the venue's address | Venue |
| `[RSVP DEADLINE]` | already set to January 20, 2027 | RSVP band |
| `[CONTACT EMAIL]` | (no longer used on the page; the "Get in touch" section was removed) | `script.js` config only |
| `[ARRIVAL TIME]`, `[EVENING ARRIVAL TIME]` | times | Schedule |
| `[WHO HAS ACCESS...]`, `[DELETION DATE...]`, `[FORM PROVIDER...]` | your privacy choices | RSVP privacy notice |

**Tip:** after replacing, search the file for `[` to catch anything you missed. Square-bracket text also includes example sentences such as `[HOW YOU MET. For example: ...]`. Replace the whole thing, brackets included.

Other things to update:

- **Schedule ("The Weekend"):** four photo-and-text blocks: Friday *Optional Welcome Drinks* ("A Few Settlers", 7–9pm, venue to follow), Saturday *Wedding Ceremony* (Islington Town Hall, 3pm), Saturday *Cocktail Hour* (Homeboy, 4pm) and Saturday *Dinner, Drinks & Questionable Dancing* (The Duke Organic, 6pm), followed by your closing message. Edit the words inside each `<article class="event">` in `index.html`. The Homeboy photo (`event-drinks.jpg`) is due to be replaced: use the same file names, or update the `src`.
- **Links with `https://www.example.com/`**: replace with real venue and honeymoon fund (Revolut) links.
- **Directions and map links:** each event's "Get directions" button and address link use a Google Maps share link (`https://maps.app.goo.gl/...`). Replace them in `index.html` if a venue changes.
- **Page title, description and sharing preview** (top of `index.html`): update `<title>`, the description, and the `og:` lines. **`og:url` and `og:image` must be full web addresses** (for example `https://eylul91.github.io/eylulmatthew/images/og-placeholder.jpg`), not relative paths, or sharing previews won't show an image.
- **Couple names:** "Matthew & Eylül" come from your brief. The small `M+E` monogram in the header is set in `index.html` (search for `brand`).
- **Hero wording:** the hero reads *are getting married / on the twenty-fourth of april 2027 / Islington, London* (search for `hero__intro` and `hero__place`). The big statement under it ("We would be honoured to have you with us...") and the red script sign-off "With all our love" are in the Welcome section and are placeholders you can reword.
- **Red script words:** the thin script words beside each heading ("Schedule", "Our Story", "Questions"...) are the `title__script` spans in each `<h2>`. Change the word freely. They are decorative and hidden from screen readers, so keep the main heading words meaningful on their own.
- **Colours and fonts:** the first block of `styles.css` (`:root`) controls all colours: the deep red `#a00e11` (frame, buttons, script words, footer) and the cream `#fbf4ea` background, sampled from the design you sent. Change a value there and it updates everywhere. Keep text colours dark enough against their backgrounds (about 4.5:1 or better).

### Maps

There is no embedded map on the site. Each event has a "Get directions" link that opens the venue in Google Maps. To change one, replace the `https://maps.app.goo.gl/...` address in `index.html`. To add a live map later, use OpenStreetMap (Share, then HTML) and paste the iframe in the Events section, with a `title` on the iframe.

---

## 3. Fonts

The look relies on two free Google Fonts:

- **Jost**, a clean geometric sans-serif, for the bold spaced capitals (headings, names, menu) and the body text.
- **Mrs Saint Delafield**, a thin signature script, for the red accent words ("Schedule", "Islington, London", "With all our love").

These are close, free matches to the style of the reference site. **I couldn't see the exact fonts it uses.** If you have a licence for others, put their names first in `--font-script`, `--font-heading` and `--font-body` at the top of `styles.css`, keeping the fallback fonts after them.

**Fallbacks:** if the fonts can't load, the site falls back to Century Gothic / Avenir / your device's own sans-serif, and to a cursive or serif face for the script words. It remains readable, but looks plainer and the script words will appear larger and heavier. **Please check the real fonts load on your own phone and computer** (the checklist below includes this).

**Privacy trade-off:** loading fonts from Google means Google can see each visitor's IP address. The site sets no cookies and has no analytics, and the footer says so honestly. If you'd rather avoid this, host the fonts yourself:

1. Download the fonts as `.woff2` files (for example from <https://gwfh.mranftl.com/fonts>, the "google-webfonts-helper" site) and put them in a new `fonts/` folder.
2. At the top of `styles.css` add, for each font, a block like:

   ```css
   @font-face {
     font-family: "Mrs Saint Delafield";
     src: url("fonts/mrs-saint-delafield-v14-latin-regular.woff2") format("woff2");
     font-display: swap;
   }
   ```

   (Jost needs one block each for weights 400, 500 and 600, plus 400 italic.)
3. Delete the three `<link ... fonts.googleapis.com / fonts.gstatic.com ...>` lines in `<head>` of `index.html`, and delete the "fonts are loaded from Google Fonts" sentence in the footer.

---

## 4. Replacing and optimising images

All pictures are currently **plain beige placeholders I generated myself** (no copyright issues). Add your own photos when you're ready, using the same file names.

**The beige border (the "mat") and its soft shadow are added automatically** around each photo, so just supply plain photos. Each photo is trimmed (`object-fit: cover`) to fit its shape, so keep faces away from the very edges.

1. Choose photos and rename them to the **same file names** as the ones in the folder (for example `hero.jpg`). That way you don't have to edit any HTML. Or use new names and update the `src="images/..."` lines in `index.html`.
2. Recommended sizes:

   | File | Shape | Suggested size |
   |---|---|---|
   | `hero.jpg` (top of page) | landscape, about 1320:1020 | 1320 × 1020 px |
   | `event-friday.jpg`, `event-ceremony.jpg`, `event-drinks.jpg` (Events) | tall portrait | 650 × 1090 px |
   | `event-dinner.jpg` | tall portrait | 650 × 1170 px |
   | `rsvp-band.jpg` | wide | 1600 × 700 px (a dark layer is added so the white words stay readable) |
   | `og-placeholder.jpg` (sharing preview) | landscape | 1200 × 630 px |

3. **Compress them.** Aim for **under about 300 KB each**. Use **WebP** or compressed **JPEG** (quality around 75-80). Free tools: <https://squoosh.app> (in your browser) or the Photos/Preview export options on your computer.
4. If you switch to WebP, change the file extension in `index.html` (for example `hero.jpg` → `hero.webp`). Don't forget the `og:image` line, which is safest as a **JPG** because some apps still don't read WebP previews.
5. **Update the `alt` text** to describe your real photo (for example `alt="Matthew and Eylül laughing on a beach at sunset"`). Alt text is read aloud by screen readers.
6. Keep the `width` and `height` attributes in sync with your new image's real dimensions. They stop the page jumping while images load.
7. Photos of people: make sure everyone shown is happy for the picture to be on a public website. Because the repository must be public on the free plan, **your couple photo will be publicly viewable** by anyone who finds the link.

If an image file is missing or fails to load, the page shows a soft coloured box with a label so the layout doesn't break.

Images below the first screen use `loading="lazy"`, so phones only download them as the guest scrolls. The hero image loads straight away.

---

## 5. RSVP: your Google Form

Both "RSVP here" buttons (top of the page and in the photo band) open your Google Form in a new tab. The site itself collects nothing and has no RSVP form, so there is nothing to set up and no Formspree limit to worry about.

**To change the form address:** in `index.html`, search for `docs.google.com/forms` and replace the address in both places.

**Tips for the Google Form:**
- In Google Forms, open Settings and check who can respond (anyone with the link) and whether guests may edit their reply.
- Responses go to a Google Sheet you control. Only share that sheet with people who need it, and delete it after the wedding.
- Set a confirmation message ("Thank you! We can't wait to celebrate with you.") and turn on email notifications.
- Your RSVP deadline can be added to the form's description. Remember to replace `[RSVP DEADLINE]` on the site too.

**Privacy:** the footer says RSVP answers are collected through a Google Form. Google's own privacy terms apply to the form.

A copy of the old built-in form (Formspree) was removed from the site. If you ever want it back, ask and it can be restored.

## 7. Creating the GitHub repository and publishing

You already have a repository at `git@github.com:Eylul91/eylulmatthew.git`. These steps assume that one.

### A. Put the files into the repository

**With Git on your computer** (run these inside the website folder):

```bash
git init -b main
git add .
git commit -m "Add wedding website"
git remote add origin git@github.com:Eylul91/eylulmatthew.git
git push -u origin main
```

- If `origin` already exists: `git remote set-url origin git@github.com:Eylul91/eylulmatthew.git`.
- If the GitHub repository already contains files (for example a README), run `git pull origin main --rebase` before pushing. If Git says the histories are unrelated, add `--allow-unrelated-histories`.
- The `git@...` address uses **SSH**, so your computer needs an SSH key added to GitHub (<https://docs.github.com/en/authentication/connecting-to-github-with-ssh>). Otherwise use the HTTPS address `https://github.com/Eylul91/eylulmatthew.git`.

**Without Git:** open the repository on github.com, click **Add file → Upload files**, drag in `index.html`, `styles.css`, `script.js`, `README.md` and the whole `images` folder, then **Commit changes**.

### B. Turn on GitHub Pages (from the `main` branch)

1. On github.com open the repository → **Settings** → **Pages** (left menu).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose **main** and folder **/ (root)**, then click **Save**.
4. Wait 1-3 minutes and refresh the Pages screen. It will show your address, which should be:

   **`https://eylul91.github.io/eylulmatthew/`**

   (GitHub turns the username into lowercase in the address.)

The site works inside this subfolder address because every file path in the site is **relative** (`images/...`, `styles.css`, `script.js`). Nothing starts with `/`. Keep it that way when you edit.

### C. Update the sharing-preview addresses

Replace `YOUR-USERNAME` and `YOUR-REPOSITORY` in the `og:url` and `og:image` lines at the top of `index.html` with `eylul91` and `eylulmatthew`, then publish again.

---

## 8. Testing the deployed site

1. Open the live address on your **phone** (on mobile data, not your home Wi-Fi) and on a computer.
2. Hard-refresh if you see old content (`Ctrl/Cmd + Shift + R`). GitHub can take a minute or two to update.
3. Click every menu item, every button and every link. Check external links open in a new tab.
4. Check every image shows (no broken-picture icons).
5. Send a **test RSVP** (attending) and a **second test** (unable to attend). Confirm both arrive, then delete them from Formspree.
6. Paste the address into WhatsApp or iMessage to check the sharing preview.
7. Ask 2-3 friends or family members, ideally on different phones, to try it and RSVP.

If the page is blank or unstyled, the cause is almost always a wrong file name (names are **case-sensitive** on GitHub: `Styles.css` ≠ `styles.css`) or a folder uploaded in the wrong place. `index.html` must sit at the top level of the repository.

---

## 9. Connecting a custom domain later

1. Buy a domain from a registrar (for example `matthewandeylul.com`).
2. In the repository: **Settings → Pages → Custom domain**, type the domain, **Save**.
3. At your registrar, add DNS records:
   - For `www.yourdomain.com`: a **CNAME** record pointing to `eylul91.github.io`.
   - For the bare domain `yourdomain.com`: four **A** records to GitHub's addresses `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153` (check <https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site> in case these have changed).
4. Wait for DNS to update (minutes to a day). In Pages settings, tick **Enforce HTTPS** when it becomes available.
5. Update `og:url` and `og:image` in `index.html` to the new domain.

Domains cost money (a few pounds a year), even though the hosting is free. A domain is optional.

---

## 10. Updating the site safely without exposing guest data

- **Never commit guest information.** No RSVP exports, spreadsheets, screenshots of replies, seating plans with names, or dietary lists. The repository is public, and Git remembers deleted files forever in its history. If you accidentally commit private data, treat it as exposed: contact GitHub support, and consider deleting and recreating the repository.
- **Keep the RSVP data only in your Google Form's response sheet**, protected by your login. Turn on two-factor authentication on GitHub, Formspree and your email.
- **Don't add secrets.** The site needs no API keys or passwords. Don't paste anything else of that kind in.
- **Keep the invitation code in mind:** anything in `script.js` is public.
- **Edit in small steps** and check changes locally (section 1) before publishing. Each publish takes a minute or two to go live. (And keep to fewer than 10 per hour.)
- **Made a mistake?** On github.com, open the **Commits** list and use **Revert** to undo a change, or restore an older version of the file.
- **Be careful with details you publish.** Anyone with the link can see the date, venue and address. Don't put phone numbers, hotel room details or children's names on the page unless you're comfortable with that.
- **After the wedding:** export what you need, **delete the submissions** from the Google Form and its response sheet (to match your privacy notice), and consider switching the repository to private or deleting it.

---

## 11. Design decisions I made (and where to change them)

Where the brief left things open, I chose sensible defaults:

| Decision | Why | Where to change |
|---|---|---|
| Design replicates the full-page reference you sent (cream paper, red frame, bold capitals, thin red script, matted photos, thin-ruled FAQ, photo RSVP band, red footer), red `#a00e11` | matches the design you asked for | `:root` and the sections in `styles.css` |
| Jost + Mrs Saint Delafield from Google Fonts | closest free fonts I could pick without knowing the reference's exact fonts | `:root` in `styles.css`, `<head>` in `index.html` (see section 3) |
| Date written as "April 24, 2027" (US style) | exactly as on your card; change it if you prefer 24 April 2027 | hero, footer, page title |
| Schedule shown as four event blocks (Friday welcome drinks; Saturday ceremony, drinks, dinner & dancing) | as you asked; unknown details left as placeholders | `<article class="event">` in `index.html`, `.event` in `styles.css` |
| Hero wording "are getting married on the twenty-fourth of april 2027" (the rest of the page writes the date as "April 24, 2027") | mirrors the reference's lowercase sentence; easy to change | `hero__intro` in `index.html` |
| `noindex` tag so search engines skip the site | keeps a private wedding page out of Google | `<meta name="robots">` in `index.html` |
| No cookies or analytics (only the Google Fonts request, see section 3) | privacy, and no cookie banner needed | n/a |
| No embedded map; "Get directions" links only | as you asked; keeps the site free of third-party map requests | Events section |
| Maximum party size of **8** per reply | stops accidental huge numbers | `max="8"` on the guest-count input (and message text in `script.js` reads it automatically) |
| Guests who select "can't attend" don't see party/dietary fields | simpler form, collects less data | `updateAttendingFields` in `script.js` |
| Hidden "spam trap" field | blocks simple bots | `_gotcha` in `index.html` |
| Menu has six links and collapses behind a button below 900 px wide | prevents cramped navigation | `900px` in `styles.css` and `script.js` |
| FAQ uses native `<details>` | works with keyboard and screen readers, no JavaScript | FAQ section |
| Sections fade in on scroll; both this and the hero animation switch off for reduced-motion users | subtle polish, accessibility | `.reveal` in `styles.css` |
| Form only sends if the form ID has been replaced | avoids fake "success" messages | `placeholderFormId` in `script.js` |

**Browser support:** current Chrome, Edge, Safari and Firefox. The only modern feature used for polish rather than function is `:has()` (highlights the chosen attendance option). If a browser lacks it, the radio buttons still work normally.

---

## 12. Testing checklist

Copy this, tick it off before you send invitations.

**Mobile layout**
- [ ] Open on a real phone: no sideways scrolling anywhere
- [ ] Menu button opens, links work, menu closes after choosing, **Escape** closes it
- [ ] Text is readable without zooming; buttons are easy to tap
- [ ] Rotate the phone: layout still looks right
- [ ] The thin red script words and the clean capitals both load (if the script looks like plain Times, the fonts haven't loaded: check your internet and the font `<link>` lines)
- [ ] The photos' beige borders look right on phone and desktop, and the two Our Story photos overlap neatly
- [ ] The four event blocks alternate sides on desktop and stack (photo first) on a phone
- [ ] Check a tablet and a wide desktop screen too

**Accessibility**
- [ ] Press **Tab** from the top: first stop is "Skip to main content", and it works
- [ ] You can see where the keyboard focus is on every link, button and field
- [ ] You can reach and use the whole page, including the form and FAQ, with the keyboard alone
- [ ] Zoom the browser to 200%: nothing overlaps or gets cut off
- [ ] Turn on "reduce motion" in your device settings: animations stop
- [ ] Every real photo has meaningful `alt` text
- [ ] Try it with a screen reader (VoiceOver on Apple devices, TalkBack on Android, or NVDA on Windows) if you can

**Form behaviour**
- [ ] Press Send with everything empty: clear error list, focus moves to it, each field shows its message
- [ ] Wrong email format is caught
- [ ] Party of 2 or more without extra names is caught
- [ ] Choosing "can't attend" hides the party and dietary fields
- [ ] A real test RSVP reaches your Google Form's response sheet
- [ ] The success message appears and the form clears afterwards
- [ ] Turn off Wi-Fi and submit: a friendly error with your email address appears
- [ ] No test data left in the form service afterwards

**Links**
- [ ] Every menu link goes to the right section
- [ ] "Get directions", venue website and honeymoon fund links all open the right pages
- [ ] Email links open an email addressed correctly
- [ ] No `example.com` links remain (search for `example.com`)
- [ ] No `[` placeholders remain (search for `[`) and no `REPLACE-WITH-VENUE-ADDRESS`, `YOUR_FORM_ID`, `YOUR-USERNAME` or `YOUR-REPOSITORY`

**Images**
- [ ] All images appear, none are blurry or stretched
- [ ] Each image is under about 300 KB (`find images -type f -size +300k` prints nothing)
- [ ] You have permission to use every photo
- [ ] Sharing the link in WhatsApp shows your preview image

**Deployment and free-plan limits**
- [ ] The repository is public, and contains **no guest data**
- [ ] Pages is set to **Deploy from a branch → main → / (root)**
- [ ] The live address works, including in a private/incognito window
- [ ] Project size is far below 1 GB (`du -sh .`)
- [ ] Privacy notice placeholders are all filled in and name the form provider you actually use
- [ ] You know when you'll delete the RSVP data after the wedding
