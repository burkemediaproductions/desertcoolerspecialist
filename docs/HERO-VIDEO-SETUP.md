# Homepage and website video guide

## Mobile hero stabilization
The mobile hero was re-exported from the supplied desktop draft. Each shot now has a stable, locked crop; framing changes only at existing scene cuts. No tracking/panning keyframes are used. Mobile file: `/public/assets/videos/home-hero-mobile.mp4`.

## Responsive homepage
Desktop video: `public/assets/videos/home-hero-desktop.mp4`
Mobile video: `public/assets/videos/home-hero-mobile.mp4`
Desktop poster: `public/assets/images/home-hero-desktop.webp`
Mobile poster: `public/assets/images/home-hero-mobile.webp`
The script selects mobile only under 768px, switches at the breakpoint, pauses outside view, and respects reduced-motion and Save-Data.

## Other videos ready to populate
1. `public/assets/videos/service-ambient.mp4` — the muted, looping home-page Our Approach video. Should be a short horizontal video, ideally 5–10 seconds. It is only rendered when the file exists at BUILD TIME, and loads when scrolled into view. Add asset then run `npm run build`.
2. `public/assets/videos/company-story.mp4` — click-to-play main company film featured on homepage and About page. The player is only rendered when the file exists at BUILD TIME. Add asset then run `npm run build`. Add captions later if available.
Both other video files are still missing from this package, so placeholder graphic treatment remains until they are supplied.

## Preview on phone
Run `npm run dev` from the Website directory. It listens on port 3000 on all network interfaces.
On Windows run `ipconfig`; look for the IPv4 address of the current Wi-Fi or Ethernet adapter (for example 192.168.1.25). Ensure phone and computer share the same Wi-Fi and visit `http://192.168.1.25:3000` (substitute your actual IP). Allow Node through Windows Firewall on Private networks if prompted. VPNs and client-isolated Wi-Fi can block LAN connections.

After edits, rerun `npm run build`. For Netlify, deploy the generated `dist` folder or push the source via GitHub.


### Source switching diagnostic
Open `http://localhost:3000/?heroDebug=1`, then resize from 1024px to 390px. The floating indicator reports `desktop` or `mobile` and the active file. It should show desktop at 821px+ and mobile at 820px and below. A real phone on the same Wi-Fi can use `http://YOUR-COMPUTER-IP:3000/?heroDebug=1`. If the debug label says mobile but footage looks wrong, this is a crop/content issue, not a switching issue. If it says poster, check reduced-motion and Save-Data preferences.
