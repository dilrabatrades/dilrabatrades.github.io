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
    "id": "nq-2026-09-24",
    "title": "NQ",
    "date": "2026-09-24",
    "ticker": "NQ",
    "direction": "Long",
    "result": "-1R",
    "category": "skip",
    "subsection": "Large Wick",
    "charts": {
      "Daily": [
        "nq-2026-09-24-daily-my28q47d-1.png"
      ],
      "7h": [
        "nq-2026-09-24-7h-my28q4xi-1.png"
      ],
      "LTF": [
        "nq-2026-09-24-ltf-my28q5n7-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: PDL as relevant level\n7h: Late london reversal into NY\nLTF: 3m entry from NY open volatility\n\nWith PDL as the relevant low here, price showed no manipulation/reversal reaction there but instead a continuation through it. The sudden bullish reversal is not supported by any daily level despite it \"looking\" great."
  },
  {
    "id": "nq-2026-09-22",
    "title": "NQ",
    "date": "2026-09-22",
    "ticker": "NQ",
    "direction": "Long",
    "result": "+2R",
    "category": "take",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-09-22-daily-my27w83j-1.png"
      ],
      "7h": [
        "nq-2026-09-22-7h-my27w8vs-1.png"
      ],
      "LTF": [
        "nq-2026-09-22-ltf-my27w9vf-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bullish continuation\n7h: London reversal profile\nLTF: 4m breakout entry on the leading asset (NQ)\n\nThis is a tricky one, but the framework + logic checks out for the breakout entry. ES did have a clear reaction at PDH, which is a relevant high, but I am leaning towards the higher-probability bullish framework here. (Daily Bullish -> London Reversal -> Breakout)"
  },
  {
    "id": "es-2026-09-18",
    "title": "ES",
    "date": "2026-09-18",
    "ticker": "ES",
    "direction": "Short",
    "result": "BE",
    "category": "skip",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "es-2026-09-18-daily-my27dnar-1.png"
      ],
      "7h": [
        "es-2026-09-18-7h-my27do5e-1.png"
      ],
      "LTF": [
        "es-2026-09-18-ltf-my27dow9-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: PDH sweep\n7h: London Reversal\nLTF: 4m breakout entry\n\nI used the wrong intraday low level to assess for a reaction (breakout/manipulation). This trade definitely could have been easily avoided."
  },
  {
    "id": "nq-2026-09-15",
    "title": "NQ",
    "date": "2026-09-15",
    "ticker": "NQ",
    "direction": "Long",
    "result": "-1R",
    "category": "skip",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "nq-2026-09-15-daily-my1wn0rg-1.png"
      ],
      "7h": [
        "nq-2026-09-15-7h-my1wn1p6-1.png"
      ],
      "LTF": [
        "nq-2026-09-15-ltf-my1wn2hi-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: SMT of PDL for a bullish profile\n7h: London Reversal\nLTF: 5-minute continuation entry from NY open volatility.\n\nAnother one of those entries where it lacks meaningful context, as it was just another CISD in a congested area."
  },
  {
    "id": "nq-2026-09-04",
    "title": "NQ",
    "date": "2026-09-04",
    "ticker": "NQ",
    "direction": "Long",
    "result": "-1R",
    "category": "take",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "nq-2026-09-04-daily-mxxte1cs-1.png"
      ],
      "7h": [
        "nq-2026-09-04-7h-mxxte2db-1.png"
      ],
      "LTF": [
        "nq-2026-09-04-ltf-mxxte34s-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: One-sided bullish \n7h: SMT of NY Reversal Profile\nLTF: 3m continuation entry supported by NY open\n\nThe NFP reaction is not as ideal, however, price began recovering after the news release, with the NY open supporting the bullish expansion. A standard 3-minute continuation entry presented itself but ultimately failed.\n\nI'd classify this as more of a B setup, though I could still see this types of entry working out more often than not with proper trade management (BE/partials)"
  },
  {
    "id": "nq-2026-08-25",
    "title": "NQ",
    "date": "2026-08-25",
    "ticker": "NQ",
    "direction": "Long",
    "result": "-1R",
    "category": "skip",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "nq-2026-08-25-daily-mxxsi6re-1.png"
      ],
      "7h": [
        "nq-2026-08-25-7h-mxxsi7iq-1.png"
      ],
      "LTF": [
        "nq-2026-08-25-ltf-mxxsi8au-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bullish reversal\n7h: Asia reversal profile\nLTF: 5m continuation entry supported by NY open\n\nPremarket price action was ideal for a true expansion day however it started dying down before NY open. At the open, price did provide the 5m CISD, but it lacks meaningful context as it was just another CISD in a congested area.\n\nA similar trade is: https://dilrabatrades.github.io/#nq-2026-08-14"
  },
  {
    "id": "nq-2026-08-21",
    "title": "NQ",
    "date": "2026-08-21",
    "ticker": "NQ",
    "direction": "Short",
    "result": "-1R",
    "category": "skip",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "nq-2026-08-21-daily-mxxq95m4-1.png"
      ],
      "7h": [
        "nq-2026-08-21-7h-mxxq96jj-1.png"
      ],
      "LTF": [
        "nq-2026-08-21-ltf-mxxq97cw-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bearish Continuation\n7h: SMT NY Reversal Profile \nLTF: 3m continuation entry supported by the NY Open dump\n\nThis day can also be classified as a large-wick day. While the entry itself is valid and tends to work more often than not, taking it before price reached the Daily Open level made it less ideal in my opinion.\n\nMy general rule of thumb for large-wick days is to finish trading before price engages with the Daily Open."
  },
  {
    "id": "nq-2026-08-14",
    "title": "NQ",
    "date": "2026-08-14",
    "ticker": "NQ",
    "direction": "Long",
    "result": "-1R",
    "category": "skip",
    "subsection": "Manipulation of Level",
    "charts": {
      "Daily": [
        "nq-2026-08-14-daily-mxwielsa-1.png"
      ],
      "7h": [
        "nq-2026-08-14-7h-mxwiemv3-1.png"
      ],
      "LTF": [
        "nq-2026-08-14-ltf-mxwientc-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bullish continuation profile\n7h: SMT of NY reversal profile\nLTF: 5m continuation entry after ES made SMT with NQ at the intraday low\n\nThe entry occurs within a congested area, where the CISD lacks meaningful context. Despite the SMT provided by ES, the market has yet to demonstrate any clear intent to break out of this range and shift bullish."
  },
  {
    "id": "nq-2026-08-07",
    "title": "NQ",
    "date": "2026-08-07",
    "ticker": "NQ",
    "direction": "Long",
    "result": "-1R",
    "category": "skip",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "nq-2026-08-07-daily-mxwho3ed-1.png"
      ],
      "7h": [
        "nq-2026-08-07-7h-mxwho44q-1.png"
      ],
      "LTF": [
        "nq-2026-08-07-ltf-mxwho51k-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Continuation of previous day reversal\n7h: Asia Reversal \nLTF: 4m entry after NY open \n\nThe key takeaway here is the deep opposing run after NFP. \n\nWe had a bullish daily framework, bullish premarket price action, and bullish NFP news. However, approaching 9:30 AM, price began making a deep opposing move. This was unusual behavior for a true expansion day, especially given the strong bullish alignment leading into the open."
  },
  {
    "id": "nq-2026-08-06",
    "title": "NQ",
    "date": "2026-08-06",
    "ticker": "NQ",
    "direction": "Long",
    "result": "+2R",
    "category": "skip",
    "subsection": "Manipulation of Level",
    "charts": {
      "Daily": [
        "nq-2026-08-06-daily-mxwh02zi-1.png"
      ],
      "7h": [
        "nq-2026-08-06-7h-mxwh03sv-1.png"
      ],
      "LTF": [
        "nq-2026-08-06-ltf-mxwh04r4-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Reversal of PDL\n7h: NY Reversal Profile\nLTF: ES sweeps out PDL, making way for NQ, the leading asset, to give an entry\n\nDespite the win, I won't take this trade again because of the small range on the opposing body. Over the long term, I don't see this yielding a positive return if I keep taking these small-range opposing bodies."
  },
  {
    "id": "es-2026-08-05",
    "title": "ES",
    "date": "2026-08-05",
    "ticker": "ES",
    "direction": "Long",
    "result": "-1R",
    "category": "skip",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "es-2026-08-05-daily-mxwg2g0s-1.png"
      ],
      "7h": [
        "es-2026-08-05-7h-mxwg2h2g-1.png"
      ],
      "LTF": [
        "es-2026-08-05-ltf-mxwg2hw1-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bullish continuation of the previous day\n7h: Asia reversal profile\nLTF: 5m breakout closure - the breakout logic is from NQ, however, entry is on ES\n\nA couple of takeaways from this entry:\n1. Entry on the lagging asset will always incur additional risks\n2. After the strength switch, NQ had a breakout framework to work with but still failed the closure that would complete the framework.\n3. A deep run after engaging with the Intraday High is not indicative of a true expansion day."
  },
  {
    "id": "nq-2026-08-04",
    "title": "NQ",
    "date": "2026-08-04",
    "ticker": "",
    "direction": "Long",
    "result": "BE",
    "category": "take",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-08-04-daily-mxw0hijh-1.png"
      ],
      "7h": [
        "nq-2026-08-04-7h-mxw0hjg3-1.png"
      ],
      "LTF": [
        "nq-2026-08-04-ltf-mxw0hk8q-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: One-sided bullish to the daily high\n7h: Asia Reversal profile\nLTF: 3m breakout entry with support from NY open volatility.\n\nI took BE here because I was overthinking. Emotions aside, this entry + framework is something I want to continue to take."
  },
  {
    "id": "nq-2026-07-24",
    "title": "NQ",
    "date": "2026-07-24",
    "ticker": "NQ",
    "direction": "Short",
    "result": "+2R",
    "category": "take",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "nq-2026-07-24-daily-mxs5po4i-1.png"
      ],
      "7h": [
        "nq-2026-07-24-7h-mxs5poyq-1.png"
      ],
      "LTF": [
        "nq-2026-07-24-ltf-mxs5pq7t-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: One-sided bearish framework\n7h: SMT of London Reversal Profile\nLTF: 5m continuation entry with support of NY open\n\nSuper standard framework with the support of NY open immediately."
  },
  {
    "id": "nq-2026-07-22",
    "title": "NQ",
    "date": "2026-07-22",
    "ticker": "NQ",
    "direction": "Long",
    "result": "BE",
    "category": "skip",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "nq-2026-07-22-daily-mxs5krj0-1.png"
      ],
      "7h": [
        "nq-2026-07-22-7h-mxs5ksf6-1.png"
      ],
      "LTF": [
        "nq-2026-07-22-ltf-mxs5kt97-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: One-sided bullish framework\n7h: NY Reversal Profile\nLTF: 2m continuation entry with support of NY open\n\nEntirely an emotional trade. I dropped down to the 2m, which I rarely take entries on, because I realized I was wrong.\n\nI was actually bearish heading into this day due to Asia + London dumping, and I failed to re-adjust and switch my bias, aka married to my bias. I panicked and dropped down to an even lower timeframe to find a continuation entry."
  },
  {
    "id": "nq-2026-07-16",
    "title": "NQ",
    "date": "2026-07-16",
    "ticker": "NQ",
    "direction": "Short",
    "result": "+2R",
    "category": "take",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "nq-2026-07-16-daily-mxs581b3-1.png"
      ],
      "7h": [
        "nq-2026-07-16-7h-mxs5823q-1.png"
      ],
      "LTF": [
        "nq-2026-07-16-ltf-mxs5830l-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: SMT Reversal\n7h: London Reversal\nLTF: 4m retest of OB continuation entry\n\nI rarely take retest entries, but the opportunity to secure 2R was provided upon the retest, so I took it."
  },
  {
    "id": "es-2026-07-10",
    "title": "ES",
    "date": "2026-07-10",
    "ticker": "ES",
    "direction": "Long",
    "result": "-1R",
    "category": "take",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "es-2026-07-10-daily-mxs4ws70-1.png"
      ],
      "7h": [
        "es-2026-07-10-7h-mxs4wt6s-1.png"
      ],
      "LTF": [
        "es-2026-07-10-ltf-mxs4wu0x-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: One-sided bullish framework\n7h: London Reversal\nLTF: 5m continuation entry supported by the open volatility\n\nThis trade was taken on the leading pair. A bullish framework + London reversal profile + NY open volatility is something I would take again. The large wick was Trump news."
  },
  {
    "id": "es-2026-07-09",
    "title": "ES",
    "date": "2026-07-09",
    "ticker": "ES",
    "direction": "Long",
    "result": "-1R",
    "category": "take",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "es-2026-07-09-daily-mxs4nfy4-1.png"
      ],
      "7h": [
        "es-2026-07-09-7h-mxs4ngos-1.png"
      ],
      "LTF": [
        "es-2026-07-09-ltf-mxs4nhqm-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: One-sided bullish framework\n7h: Asia Reversal Profile\nLTF: 3m continuation entry supported by the NY open volatility\n\nThe only thing that I would point out is that I willingly took this on the lagging asset, but the framework is something I would take again."
  },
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
