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

### After an update

A phone keeps a saved copy so the app can open without internet. From version 1.2.0 on, a new deploy replaces it by itself.
Coming from an older copy, close the app fully and open it twice.
To check, open Account and look at **Preview version**. Raise `version` in `package.json` when you deploy a change.

## Install it on a phone

- **iPhone:** open the link in Safari, tap Share, then Add to Home Screen.
- **Android:** open the link in Chrome, tap the menu, then Install app or Add to Home screen.

## Let the client choose the designs

- **Home:** the button on Home ("Home design P, Change") opens all designs. Swipe, then tap **Use design**.
- **Cards:** the switch at the bottom of every module (Card design 1 2 3 4) changes the cards on the spot.
- **Send my picks** opens the phone's share box with a message naming both choices.
- Send a link that opens on your choice: `https://your-site.vercel.app/?home=K&cards=2`
  (home: I, J, K, P, N, O or Mix. cards: 1 to 4).
- **Hide the design buttons** gives a clean view. Bring them back from Account.
- Waiting, empty and error screens are under Account.

## Where things are

| What | File |
| --- | --- |
| Home designs (used by Deep Search and IOC) | `src/screens/home/variants.jsx` |
| Card design 1 | `src/ui/cards.jsx` |
| Card designs 2, 3 and 4 | `src/ui/cardDesigns.jsx` |
| Home numbers, lists of designs, designs shown first (`DEFAULT_HOME`, `DEFAULT_CARDS`) | `src/data/home.js` |
| Sample records | `src/data/records.js` |
| The nine modules | `src/data/modules.js` |
| Colours, type, spacing | `src/styles.css` |
| Moving between screens | `src/nav/navigation.jsx` |
| Sheets, dialogs, side menu | `src/ui/overlays.jsx` |
| Pictures in the design picker | `public/home/*.webp`, `public/cards/*.webp` |

To add a Home design: write it in `variants.jsx`, add it to `VARIANTS` in `home.js`, and put a 390 x 780 picture in `public/home/`.
To remove one, delete its line from `VARIANTS`.
