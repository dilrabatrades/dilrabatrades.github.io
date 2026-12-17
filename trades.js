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
    "id": "es-2026-07-08",
    "title": "ES",
    "date": "2026-07-08",
    "ticker": "ES",
    "direction": "Long",
    "result": "BE",
    "category": "skip",
    "subsection": "Large Wick",
    "charts": {
      "Daily": [
        "es-2026-07-08-daily-mxs4ddp0-1.png"
      ],
      "7h": [
        "es-2026-07-08-7h-mxs4deif-1.png"
      ],
      "LTF": [
        "es-2026-07-08-ltf-mxs4dfby-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Intraday manipulation of relevant low\n7h: Late London Reversal -> NY Continuation\nLTF: 5m continuation entry with target to Daily Open level\n\nI took the lagging asset, as NQ had already hit the Daily Open level when I entered.\n\nPro Tip: Usually, on large-wick reversal days, we want to use the Daily Open level as our TP"
  },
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
        "nq-2026-07-07-daily-mxs3sal9-1.png"
      ],
      "7h": [
        "nq-2026-07-07-7h-mxs3zh7u-1.png"
      ],
      "LTF": [
        "nq-2026-07-07-ltf-mxs3khci-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: SMT Reversal\n7h: Asia Reversal\nLTF: Breakout of Intraday Low\n\nTIP: Intraday levels are typically used in a neutral environment where both bullish and bearish frameworks are still valid."
  }
];
