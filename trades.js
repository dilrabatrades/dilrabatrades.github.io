/* =====================================================================
   dilrabatrades — YOUR TRADES LIVE HERE
   Easiest way to add or edit trades: go to dilrabatrades.github.io/add.html
   You can also edit this file by hand on GitHub:
     - category must be "take" (Would take again) or "skip" (Would NOT take again)
     - subsection is any group name you like, or "" for none
     - charts holds pictures per timeframe, e.g. "Daily": ["nvda.png"] (file names in the main folder)
     - in notes, \n means a new line
   ===================================================================== */

const SITE = {
  "name": "dilrabatrades",
  "tagline": "Every trade, the good and the bad. Would I take it again?",
  "twitter": ""
};

const TRADES = [
  {
    "id": "nq-2026-07-07",
    "title": "NQ",
    "date": "2026-07-07",
    "ticker": "NQ",
    "direction": "Short",
    "result": "+2R",
    "category": "take",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-07-07-daily-mxs3sal9-1.png",
        "nq-2026-07-07-daily-mxs3sz6p-2.png"
      ],
      "7h": [
        "nq-2026-07-07-7h-mxs3kgko-1.png",
        "nq-2026-07-07-7h-mxs3t021-2.png"
      ],
      "LTF": [
        "nq-2026-07-07-ltf-mxs3khci-1.png",
        "nq-2026-07-07-ltf-mxs3t0uo-2.png"
      ]
    },
    "images": [],
    "notes": "Daily: SMT Reversal\n7h: Asia Reversal\nLTF: Breakout of Intraday Low\n\nTIP: Intraday levels are typically used in a neutral environment where both bullish and bearish frameworks are still valid."
  },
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
  }
];
