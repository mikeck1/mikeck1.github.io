# ThisClose

ThisClose is a free pass-and-play party game for families and friends, by Team Walter Games.

One player, the Clue Giver, sees a secret spot on a bar between two opposites (like *Cold* and *Hot*) and gives a one-word clue. Their team slides a marker to where they think the clue lands. The closer they get, the more points they score.

Play it at https://mikeck1.github.io/

## Run it locally

It's a static site with no build step:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. The service worker is disabled on localhost so edits show up on refresh.

## iPhone app promotion and the download funnel

The web game points players to the iOS app (App Store id `6839904409`) in four places:

| Where | Who sees it | Campaign token (`ct`) |
|---|---|---|
| Apple Smart App Banner (`<meta name="apple-itunes-app">` on the game, About, Support and Change Log pages) | Safari on iPhone and iPad only; Apple draws it and hides it until the app is live | none yet; once you have the provider token, change the tag to `content="app-id=6839904409, affiliate-data=ct=web-smart-banner&pt=<token>"` on those four pages (Safari reads it from the HTML, so `script.js` can't set it) |
| Banner card below the game, closable (stays closed 90 days) | Everyone else except Android: desktop, other iOS browsers, in-app browsers (Instagram, TikTok…) | `web-banner` |
| Line under the buttons after a reveal, from round 2 | Same as the banner, until it's closed | `web-endgame` |
| "iPhone App" link in the footer | Everyone except Android | `web-footer` |

All of it is set in one place at the top of the "iPhone app promotion" section of `script.js`:

- `APP_STORE_LIVE = false`: nothing shows until you set it to `true` at launch. To try it before then, add `?appbanner=1` to the URL (shows it on any device, even Safari on iOS and Android); `?appbanner=reset` also forgets that you closed the banner.
- `APP_STORE_PROVIDER_TOKEN = ''`: paste the `pt` value from App Store Connect › Apps › ThisClose › App Analytics › Sources › Campaigns › Generate a campaign link. Without it the links still open the App Store, but Apple can't attribute them to a campaign.
- Links are built as `https://apps.apple.com/app/apple-store/id6839904409?pt=<token>&ct=<placement>&mt=8`.

### The funnel, end to end

1. **Website visits and promo events**: the site's anonymous daily counts (`usage` in `script.js`, sent to `counts.colorducky.workers.dev`, shown in the analytics portal under ThisClose): `page_open`, then `banner_shown|<ct>` (once per page view, only when the banner is actually on screen), `banner_click|<ct>` and `banner_dismissed|web-banner`. No cookies, no identifiers. Click-through rate = `banner_click|web-banner` ÷ `banner_shown|web-banner`. (Google Analytics on the page also shows traffic and referrers.) The portal's ThisClose config (`portal.config.json` in the analytics-portal repo) doesn't chart these keys yet: add metrics for `banner_shown`, `banner_click` and `banner_dismissed` there (with a ranking by `banner_click` to split it per `ct`).
2. **App Store**: App Store Connect › App Analytics › Sources › **Campaigns** lists each `ct` with impressions, product page views, downloads (first-time and redownloads), usage (sessions), sales (proceeds) and subscriptions. Usage numbers only come from people who share analytics with developers. **Web Referrers** shows the Smart App Banner and any other links without a `ct`. A campaign shows up at least 24 hours after its first use and once at least 5 people have downloaded through it; each metric needs 5+ in the date range to be shown.
3. **In the app**: the app's own anonymous counts (the same collector, platform `ios`) show what new players do: first open, rounds played, packs, purchases.
4. **Money**: AdMob (ad revenue per app, eCPM, fill) and App Store Connect Sales and Trends / App Analytics proceeds (Remove Ads and card packs).

### Campaign tokens for other places

Use the same link format with these `ct` values (up to 30 characters; keep them lowercase) so every source shows up as its own row in App Analytics:

| Source | `ct` |
|---|---|
| TikTok bio / posts | `tiktok` |
| Instagram bio / Stories | `instagram` |
| YouTube (Shorts, descriptions) | `youtube` |
| Reddit posts and comments | `reddit` |
| Printed QR codes (flyers, party packs) | `qr-print` |
| Email / newsletter | `email` |

For social bios, point at a tracking link (`https://counts.colorducky.workers.dev/go/<slug>`, set up in the analytics portal's Content › Links) whose target is the campaign link above. That counts the bio clicks too, and the bio never has to change if the target does.

## Files

- `index.html`, `style.css`, `script.js`: the game
- `clues.json`: the default card deck
- `sw.js`: offline support (bump `CACHE_NAME` when the precache list changes)
- `about.html`, `terms.html`, `privacy.html`, `changelog.html`, `support.html`: site pages (privacy, terms and support also cover the iOS app)
- `ads.txt`: authorized seller for the website's AdSense ads; `app-ads.txt`: the sellers for the iOS apps' ads
- `WEB-ADS.md`: which web ads are set up and how, and the earlier research
- `bonus.json`: the Bonus Pack a reward ad adds (a copy of the app's `Packs/bonus.json`)
- `paint-the-page/`: privacy policy, terms, support and third-party notices of Paint the Page (generated by its repository's `tools/legal_site.py`; do not edit here)

---

ThisClose™ © 2026 Team Walter Games. All rights reserved.
