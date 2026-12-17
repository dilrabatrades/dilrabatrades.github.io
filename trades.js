/* =====================================================================
   dilrabatrades — YOUR TRADES LIVE HERE
   Easiest way to add or edit trades: go to dilrabatrades.github.io/add.html
   You can also edit this file by hand on GitHub:
     - category must be "take" (Would take again) or "skip" (Would NOT take again)
     - subsection is any group name you like, or "" for none
     - images are file names in the main folder, e.g. ["nvda.png"]
     - in notes, \n means a new line
   ===================================================================== */

const SITE = {
  "name": "dilrabatrades",
  "tagline": "Every trade, the good and the bad. Would I take it again?",
  "twitter": ""
};

const TRADES = [
  {
    "id": "test-2026-12-17",
    "title": "test",
    "date": "2026-12-17",
    "ticker": "",
    "direction": "Long",
    "result": "",
    "category": "take",
    "subsection": "",
    "images": [
      "test-2026-12-17-mxs2v7tg-1.png",
      "test-2026-12-17-mxs2v8p6-2.png",
      "test-2026-12-17-mxs2v9jo-3.png"
    ],
    "notes": "test 3 images"
  },
  {
    "id": "nq-2026-12-17",
    "title": "NQ",
    "date": "2026-12-17",
    "ticker": "NQ",
    "direction": "Long",
    "result": "+2.5",
    "category": "take",
    "subsection": "Premarket",
    "images": [
      "nq-2026-12-17-mxs2s8lb-1.png"
    ],
    "notes": "test"
  },
  {
    "id": "example-spy-reclaim",
    "title": "SPY opening range reclaim",
    "date": "2026-12-15",
    "ticker": "SPY",
    "direction": "Long",
    "result": "+2.1R",
    "category": "take",
    "subsection": "A+ setups",
    "images": [
      "images/example-take.svg"
    ],
    "notes": "EXAMPLE TRADE — replace me with a real one.\n\nWaited for price to reclaim the opening range high and hold it on a retest. Entry on the retest, stop under the range, target the prior day high.\n\nWhy I'd take it again: I waited for confirmation and didn't chase."
  },
  {
    "id": "example-tsla-fomo",
    "title": "TSLA chase after a big green candle",
    "date": "2026-12-12",
    "ticker": "TSLA",
    "direction": "Long",
    "result": "-1R",
    "category": "skip",
    "subsection": "FOMO",
    "images": [
      "images/example-skip.svg"
    ],
    "notes": "EXAMPLE TRADE — replace me with a real one.\n\nBought after a huge candle because I was scared to miss it. No level, no plan, stop was a guess.\n\nWhy I wouldn't take it again: entered on emotion, not a setup."
  }
];
