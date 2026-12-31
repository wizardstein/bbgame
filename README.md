# joaca.beard-brothers.ro

The public page of the game **Școala de Meserii**. The browser game that came before it is in git, at `f44f6d6`.

| Address | What it is | Where it is written |
| --- | --- | --- |
| `/`, `/en/` | The game's page, Romanian and English | `page/home.js` |
| `/suport/`, `/en/support/` | Support, the address both stores ask for | `page/support.js` |
| `/confidentialitate/`, `/en/privacy/` | Privacy, for the game and for this page | `page/privacy.js` |

- **The words** of the page are in `page/words.js`, both languages side by side. The five rules at the top of it bind.
- The six pages are plain HTML, written at build time by a small plugin in `vite.config.js`: no framework, no cookies, nothing loaded from
  elsewhere. `page/page.js` starts the film and asks the school's site for the number of donated bricks; if there is no answer, the page
  simply does not mention one.
- Pictures and films in `page/img/` and `page/film/` were recorded from the game itself. Colours come from its `game/ui/look.gd`. What the
  trophies are stays a surprise: in `surpriza.webp` a cloth covers them (the one thing the game does not have), and the films stop before one.
- `vercel.json` says whom the browser may talk to. A new address there also goes into `page/privacy.js`.
- `npm run build && npm run check`: every link answers, both languages match, the privacy page names whom the page talks to.

## Launch day

The game opens in the App Store and in Google Play on the same day, and the page treats them alike.

1. Privacy (`page/privacy.js`) speaks only of the iPhone and iPad game, because that is the one that exists. Write the Android game's part
   beside it, from its code: a section after `ios`, and its heading in "how long data stays", in both languages.
   The support page (`page/support.js`) needs the same: progress, coins and leaderboard are told there for the iPhone and iPad game.
2. Put both addresses in `STORES`, in `page/site.js`. With only one, the page keeps saying "coming soon" and `npm run check` fails, naming
   the missing one. With both, it shows two equal buttons and, on computers, a QR code that leads to the page itself.
3. Build, check, deploy.

## Commands

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/, which Vercel serves
```
