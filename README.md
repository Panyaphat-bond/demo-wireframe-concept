# PLAY TV & Mobile Wireframes

Standalone HTML, CSS and browser JavaScript. The starting point is React prototype commit `a3dcf6e`. This folder contains the Home and Sports wireframes for TV and Mobile.

## Run locally

From this folder, start any static HTTP server. For example:

```sh
python3 -m http.server 5180 --bind 127.0.0.1
```

Open [TV Sports](http://127.0.0.1:5180/?view=wireframe&device=tv&flow=sports&screen=sports-main) or [Mobile Home](http://127.0.0.1:5180/?view=wireframe&device=mobile&flow=home&screen=home). The browser loads the JavaScript modules over HTTP. There is no npm install or build step.

## Edit and host

- `index.html` loads the styles and starts the board. `js/board.js` manages links, device switching, remote keys and return-to-card navigation.
- `js/TvHome.js`, `js/SportsMain.js` and `js/MobileHome.js` contain the rails, card data and render functions. `js/MatchDetail.js`, `js/LivePreviewPlayer.js` and `js/Checkout.js` contain the detail, player and mock OTP interactions.
- `js/dom.js` applies those render functions to native DOM elements and preserves focus and scroll during updates.
- `css/` and `assets/` contain the styles and local images. See [design.md](design.md) for layout and interaction rules.

Publish the folder as a static site with `index.html` at the site root. Relative script, stylesheet and image paths also support hosting under a repo subpath. Share from the board for links scoped to a device, flow, screen, league or team. Match details opened directly from a Share link show the sample match, as in the source prototype.

## Try the prototype

On TV, use arrow keys or numpad 8/2/4/6, Enter or numpad 5, and Escape. Mobile uses taps and horizontal and vertical scrolling. In Sports settings, toggle Match Schedule and League LIVE. On TV, choose A, B or C to try the Sports Main entry variants.

For a mock redemption, use any four digits. Reset flow restores the free offer. There is no real video playback, OTP delivery or billing.
