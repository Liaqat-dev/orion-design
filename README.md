# Orion Intelligence, design preview

A clickable version of the app design. It installs on a phone and works without internet.
All records are sample data. Nothing is sent anywhere, and there is no server.

## Run it on your computer

Needs Node 22 or newer.

```bash
npm install
npm run dev
```

To see it on your phone, open the "Network" address it prints. Both devices must be on the same Wi-Fi.
(Installing needs https, so use the Vercel link for that.)

## Put it on Vercel

**With GitHub:** push this folder to a repository, then in Vercel choose Add New, Project, and import it.
Leave every setting as it is and press Deploy.

**Without GitHub:** run this in the folder and accept the defaults.

```bash
npx vercel --prod
```

`vercel.json` already handles page links and keeps the site out of search engines.
The link is still open to anyone who has it.

## Install it on a phone

- **iPhone:** open the link in Safari, tap Share, then Add to Home Screen.
- **Android:** open the link in Chrome, tap the menu, then Install app or Add to Home screen.

## Let the client choose a Home design

- The button on Home ("Home design P, Change") opens all designs. Swipe, then tap **Use design**.
- **Send my pick** opens the phone's share box with a message naming the design.
- Send a link that opens on one design: `https://your-site.vercel.app/?home=K` (I, J, K, P, N, O or Mix).
- **Hide the button on Home** gives a clean view. Bring it back from Account, Home design.
- Waiting, empty and error screens are under Account.

## Where things are

| What | File |
| --- | --- |
| Home designs | `src/screens/home/variants.jsx` |
| Home numbers, list of designs, first design shown (`DEFAULT_HOME`) | `src/data/home.js` |
| Sample records | `src/data/records.js` |
| The nine modules | `src/data/modules.js` |
| Colours, type, spacing | `src/styles.css` |
| Moving between screens | `src/nav/navigation.jsx` |
| Sheets, dialogs, side menu | `src/ui/overlays.jsx` |
| Pictures in the design picker | `public/home/*.webp` |

To add a Home design: write it in `variants.jsx`, add it to `VARIANTS` in `home.js`, and put a 390 x 780 picture in `public/home/`.
To remove one, delete its line from `VARIANTS`.
