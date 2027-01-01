# Can mikeck1.github.io run ads?

## Status, 2026-12-31

- **AdSense approved** (email and "Ready" in AdSense ▸ Sites), `ads.txt` authorized. Publisher `ca-pub-7738904226951665`.
- **Banner: live.** Display unit "ThisClose web - below game" (slot `1154953812`) in `index.html`: 320×100 on phones, 468×60 on tablets and smaller windows, inside the game, right under it; 160×600 in the right margin on screens 1340px and wider. The owner chose it close (2027-01-01): about 32px under the buttons, right under the card on the pass-the-phone screen. That is nearer than AdSense's 150px recommendation for games, so watch the Policy center; if Google flags accidental clicks, widen the gap in `style.css`. After "Next" the banner is held lower for 1.5 s so a second tap can't hit it (`holdAdBelow` in `script.js`). The size is in the `<style>` block in `index.html`, because Google doesn't support sizing an ad unit from a stylesheet file. An unfilled slot keeps its space.
- **Second banner (2027-01-01):** the same unit again, slim, between the header and the game: 320×50 on phones, 468×60 on tablets and smaller windows, hidden at 1340px and wider. It stays on screen all through a turn on a phone, 200px or more from the buttons the game is played with, 16px from the header and team buttons. Both banners count as one unit in AdSense's reports.
- **Auto ads:** on for the text pages, overlay formats off. The game page (`/` and `/index.html`) is excluded, so Google never places its own ads inside the game.
- **Auto optimize:** on, with winners applied automatically (50% of traffic), so it may try other formats on the text pages. The game page is excluded from Auto ads.
- **In-game ads (H5 Games Ads): built, switched off.** Application sent 2026-12-29, no answer yet. A full-screen ad between turns (every 2nd turn, at least 60 s apart) and a reward ad in the Deck window that adds the Bonus Pack, the same as the iPhone app. **When Google accepts:** set `H5_ADS = true` in `script.js`, then bump `script.js?v=` in `index.html`, `sw.js` and `sw.js`'s `CACHE_NAME`.
- **Test device:** open the site once with `?adtest=1` in each browser you use (`?adtest=0` undoes it; clearing site data does too). That browser asks for test ads only on the game page, and shows the in-game ads as Google's mock ads. Its usage counts go in as dev, not visitors. The text pages' Auto ads aren't covered. `data-adtest` isn't in Google's AdSense docs (`data-adbreak-test` is), so still don't click.
- **Testing:** localhost always asks for test banners; add `?adtest=1` for the in-game ones. A blocker (Brave Shields too) hides or stubs the ads. Never click live ads.
- Counted anonymously once the in-game ads are on: `ad_break|between-turns`, `ad_reward|offered`, `ad_reward|viewed`.
- **Owner's to do:** AdSense asks for tax information (AdSense ▸ Home ▸ Add tax information).
- European consent message: active. US states opt-out message: published 2026-12-29.

Research only, December 20, 2026. Nothing has been signed up for and no ad code is on the site.

## Short answer

**Probably yes for AdSense, even without a custom domain, but approval is the hard part, and a custom domain (about $10–15 a year) makes everything simpler and more durable.** The often-repeated "AdSense won't take a github.io site" is out of date or incomplete: since March 2023 AdSense accepts subdomains of platforms on the [Public Suffix List](https://publicsuffix.org/list/public_suffix_list.dat), and `github.io` is on that list, so `mikeck1.github.io` counts as its own site. The smaller networks (Ezoic, Carbon, EthicalAds, Monumetric) all have traffic minimums this site doesn't meet yet. Recommendation below.

## AdSense on `*.github.io`

- **The 2023 change.** In February 2023 Google told publishers that, from March 20, 2023, the only "sites" you can add are domains (`example.com`), subdomains on platforms already on the Public Suffix List (example: `site.appspot.com`), and sites managed by AdSense platform partners (example: `site.blogspot.com`). Other subdomains can no longer be added on their own. ([AdSense Help: Changes to the Sites page](https://support.google.com/adsense/answer/12170421?hl=en), [PSL mailing list post quoting Google's notice](https://groups.google.com/g/publicsuffix-discuss/c/bu0WPyWRyd8))
- **`github.io` is on the Public Suffix List** (checked today in the live list, GitHub's private-domain section). So `mikeck1.github.io` is treated like a domain of its own, which is also why it's the "root" for `ads.txt` and `app-ads.txt` here.
- **Blogs and forums still say it can't be done** ("URL must be a valid top-level domain", "github.io without a custom domain hits the same wall as Vercel and Netlify"). Those reports are either from before 2023, about hosts that aren't on the PSL, or about project sites (`user.github.io/repo`), which can't put files at the domain root. I found no official Google page that names github.io either way. ([DEV: AdSense and free subdomains](https://dev.to/sh20raj/monetizing-adsense-free-subdomain-websites-with-a-tld-1j7d), [DEV: why AdSense won't approve a vercel.app site](https://dev.to/morinaga/why-google-adsense-will-not-approve-a-vercelapp-site-110b), [Stack Overflow archive: AdSense with GitHub Pages](https://kiwix.lema.org/stackoverflow.com_en_all_2023-11/questions/69243354/can-i-use-adsense-with-github-pages))
- **Verifying ownership** is possible on GitHub Pages: AdSense accepts its code snippet in `<head>`, a line in `ads.txt` at the site root, or a meta tag. The crawler (`Mediapartners-Google`) has to be able to fetch the page. Review usually takes a few days, sometimes 2–4 weeks. ([AdSense Help: Add a site](https://support.google.com/adsense/answer/9130038?hl=en))
- **The real risk is the content review, not the domain.** AdSense reviews sites against its program policies; a single-page game with little text is the classic "low value content" rejection. The About, Support, Privacy, Terms and Change Log pages help. A few pages of original text (how to play, card ideas, game-night tips) would help more.
- **For in-game ads (interstitial or rewarded between rounds)** Google's product is **H5 Games Ads** (the Ad Placement API, `adBreak()`). It needs a separate application, is still described as a closed beta, and approval isn't guaranteed. Regular AdSense display units go beside the game, not inside it. ([H5 Games Ads](https://adsense.google.com/start/h5-games-ads/), [Ad Placement API: how to sign up](https://developers.google.com/ad-placement/docs/signup))

## With a custom domain

- **Cost:** the domain itself (typically about $10–15 a year for a `.com`). GitHub Pages hosting and HTTPS stay free.
- **Setup:** in the repo's Settings › Pages, set the custom domain (this adds a `CNAME` file). DNS: a `CNAME` record for `www` pointing at `mikeck1.github.io`, and for the apex either GitHub's four `A` (and `AAAA`) records or an `ALIAS`/`ANAME`. GitHub recommends using `www` and setting both, so it redirects between them; verify the domain in your GitHub account first to prevent takeovers; tick **Enforce HTTPS** (can take up to 24 hours to become available). GitHub then redirects the old `mikeck1.github.io` address to the custom domain (check it after switching). ([About custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages), [Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site))
- **Things to change at the same time:**
  - `script.js` › `COUNTS.hosts` only counts `mikeck1.github.io`: add the new domain or the anonymous counts stop.
  - `app-ads.txt`: AdMob looks for it at the root of the **developer website in the App Store listing** (the Marketing URL), probing at most one subdomain level and never `www.` or `m.` ([AdMob: set up app-ads.txt](https://support.google.com/admob/answer/9363762?hl=en)). Update the Marketing URL in App Store Connect to the new domain (the apex, e.g. `example.com`) and make sure `https://example.com/app-ads.txt` serves the file directly. Don't rely on the github.io redirect for the crawler. Same for the Privacy Policy and Support URLs in App Store Connect and the app.
  - **`ads.txt`** (new, for the website's own ads) sits next to `app-ads.txt` at the root. If AdSense and AdMob are the same Google publisher account, its line is the same as the one already in `app-ads.txt`: `google.com, pub-7738904226951665, DIRECT, f08c47fec0942fa0`. Ad networks other than Google add their own lines.
- **Why it's worth it even though github.io works:** you own the address (moving hosts later doesn't break links, QR codes, the App Store listing or ad approvals), it looks more trustworthy on social and in the App Store, and Ezoic and similar networks only work on a domain you control.

## Consent (EEA, UK, Switzerland, US states)

- To serve **personalized** AdSense ads in the EEA and UK (since January 16, 2024) and Switzerland (since July 31, 2024), the site needs a **Google-certified CMP integrated with the IAB TCF**. Without one, those visitors get non-personalized or limited ads at best. Options: AdSense's own **Privacy & messaging** consent message (free, simplest), a third-party certified CMP (Usercentrics, Sourcepoint, OneTrust…), or your own certified one. ([Google consent management requirements](https://support.google.com/adsense/answer/13554116?hl=en))
- Privacy & messaging also has a US state regulations message (the "do not sell or share" opt-out). Turn it on if ads go live.
- Google Analytics already on the page sets cookies; adding a consent message is a good moment to put Google's Consent Mode on GA too.
- The site's own pages promise no ads today: the Privacy Policy ("The website has no ads"), Support ("The website at mikeck1.github.io has no ads") and Change Log ("The website stays free and ad-free"). They'd all have to change before any ad goes live, and the Privacy Policy would need an ads section like the app's.

## Alternatives

| Network | Fit for this site today | Source |
|---|---|---|
| **Ezoic** | No. Now asks for 250,000+ monthly active users (sites already monetizing before February 19, 2026 are grandfathered), and in practice needs a domain you control. | [Ezoic requirements](https://support.ezoic.com/kb/article/getting-started-ezoics-requirements) |
| **Carbon Ads** | No. 10,000+ pageviews in the last 30 days to apply, aimed at developer and design audiences, and must be the only ad on the site. | [Carbon FAQ](https://carbonads.net/faq) |
| **EthicalAds** | No. Developer-focused sites with 50,000+ pageviews a month. | [EthicalAds publisher FAQ](https://www.ethicalads.io/publishers/faq/) |
| **Media.net** | Unlikely. No published minimum, but every site is reviewed by hand and it prefers English content with US, UK and Canada traffic; a one-page game is a weak application. | [MonetizeMore review](https://www.monetizemore.com/blog/ad-network-review-media-net) |
| **Monumetric** | No. About 10,000 pageviews a month for its entry tier (third-party figure; Monumetric doesn't publish it clearly), and a setup fee has been reported at that tier. | [Mediavine vs Monumetric comparison](https://www.xpay.sh/publishers/compare/mediavine-vs-monumetric/) |

## Recommendation

1. **Don't add web ads now.** The website's job right now is to send players to the iPhone app, where each player is worth far more (AdMob interstitials and rewarded ads, Remove Ads, card packs) than a display banner on a page people mostly look at while playing. Web ads would also compete with the App Store banner for the same space and break the "ad-free website" promise in three public pages.
2. **Buy a custom domain soon anyway** (about $10–15 a year) and switch to it before the app has much traffic: the App Store Marketing, Privacy and Support URLs, `app-ads.txt`, QR codes and social bios then point at an address you'll keep. Do the checklist in "Things to change at the same time" in the same change.
3. **If you want web ad revenue later:** add more text pages first, apply to AdSense with the site (github.io or the custom domain both work in principle), turn on Google's Privacy & messaging consent message for EEA/UK/Switzerland and US states, add `ads.txt`, and update the Privacy Policy, Support and Change Log. Consider H5 Games Ads for a between-rounds ad instead of banners. Skip Ezoic, Carbon, EthicalAds and Monumetric until traffic is in the tens of thousands of pageviews a month.
