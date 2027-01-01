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
    "id": "es-2026-12-18",
    "title": "ES",
    "date": "2026-12-18",
    "ticker": "ES",
    "direction": "Long",
    "result": "+2R",
    "category": "take",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "es-2026-12-18-daily-mydemdy0-1.png"
      ],
      "7h": [
        "es-2026-12-18-7h-mydemeo2-1.png"
      ],
      "LTF": [
        "es-2026-12-18-ltf-mydemffm-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bullish continuation of previous day \n7h: Asia reversal\nLTF: 4m breakout of PDH\n\nThere was a more standard 5m breakout entry but the logic + framework still remained the same. Standard breakout entry for NY."
  },
  {
    "id": "nq-2026-12-16",
    "title": "NQ",
    "date": "2026-12-16",
    "ticker": "NQ",
    "direction": "Long",
    "result": "-1R",
    "category": "skip",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-12-16-daily-mydeh4ex-1.png"
      ],
      "7h": [
        "nq-2026-12-16-7h-mydeh57z-1.png"
      ],
      "LTF": [
        "nq-2026-12-16-ltf-mydeh602-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Sweep of relevant low\n7h: Asia reversal\nLTF: 15m premarket breakout of intraday high\n\nAvoidable loss. At the time of entry, I viewed price as sweeping out the consolidation low and breaking out of the intraday high.\n\nI need to keep in mind that any premarket entries that I take require price to show a one-sided intent to a DOL and this does not fit the requirement."
  },
  {
    "id": "nq-2026-12-08",
    "title": "NQ",
    "date": "2026-12-08",
    "ticker": "NQ",
    "direction": "Short",
    "result": "-1R",
    "category": "take",
    "subsection": "Manipulation of Level",
    "charts": {
      "Daily": [
        "nq-2026-12-08-daily-myde6vd9-1.png"
      ],
      "7h": [
        "nq-2026-12-08-7h-myde6w28-1.png"
      ],
      "LTF": [
        "nq-2026-12-08-ltf-myde6ws2-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bearish continuation\n7h: NY reversal\nLTF: 3m continuation entry after NY open sets up the reversal profile\n\nThe speed of the dump after taking out the intraday high makes this continuation entry really nice. Unfortunate that price had to re-sweep to deliver the move."
  },
  {
    "id": "nq-2026-11-25",
    "title": "NQ",
    "date": "2026-11-25",
    "ticker": "NQ",
    "direction": "Short",
    "result": "+2R",
    "category": "take",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-11-25-daily-mydby7zg-1.png"
      ],
      "7h": [
        "nq-2026-11-25-7h-mydby8o4-1.png"
      ],
      "LTF": [
        "nq-2026-11-25-ltf-mydby9cq-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: PDL to assess for a reaction (breakout or manipulation)\n7h: Asia reversal\nLTF: 15m continuation entry out of PDL\n\nAs mentioned, the setup works in \"normal market conditions\", but since the market had already expanded 800+ points before my entry, I just have to accept that sometimes I would need a wider stop to avoid getting trailed out by the added volatility. \n\nOther than that, the logic of using PDL as our reaction point with the intraday price development is something I want to continue to do."
  },
  {
    "id": "es-2026-11-24",
    "title": "ES",
    "date": "2026-11-24",
    "ticker": "ES",
    "direction": "Long",
    "result": "-1R",
    "category": "skip",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "es-2026-11-24-daily-myd5w2yi-1.png"
      ],
      "7h": [
        "es-2026-11-24-7h-myd5w3rf-1.png"
      ],
      "LTF": [
        "es-2026-11-24-ltf-myd5w4ib-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bullish continuation of previous day\n7h: NY reversal\nLTF: 4m continuation entry with support of NY open volatility\n\nThe key observation here is the push higher out of Asia. I read it as a failed swing to PDH, which was the main idea for my entry. However, the sustained push lower after Asia's push could be seen as bearish enough to mark that high as HOD instead.\n\nThis is a tricky call, but I would lean towards not taking this again since the bearish framework was cleaner overall. If the run lower that formed the wick had been weak and not \"expansive\", I'd lean towards in taking this trade again."
  },
  {
    "id": "nq-2026-11-20",
    "title": "NQ",
    "date": "2026-11-20",
    "ticker": "NQ",
    "direction": "Short",
    "result": "+1.5R",
    "category": "take",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-11-20-daily-myd4y37n-1.png"
      ],
      "7h": [
        "nq-2026-11-20-7h-myd4y3xf-1.png"
      ],
      "LTF": [
        "nq-2026-11-20-ltf-myd4y5fi-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bearish continuation of previous day sweep\n7h: SMT of NY reversal\nLTF: 3m Breakout of intraday low\n\nThe key observation here to note is the speed in which NQ breaks down after it makes the SMT for NY reversal profile. If it was a slow and grinding price action after making the SMT, I would not have entertained this breakout."
  },
  {
    "id": "nq-2026-11-19",
    "title": "NQ",
    "date": "2026-11-19",
    "ticker": "NQ",
    "direction": "Long",
    "result": "-1R",
    "category": "take",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-11-19-daily-myd4lr6l-1.png"
      ],
      "7h": [
        "nq-2026-11-19-7h-myd4lru8-1.png"
      ],
      "LTF": [
        "nq-2026-11-19-ltf-myd4lsjw-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Continuation of previous day reversal\n7h: Asia reversal\nLTF: 15m breakout entry upon engaging PDH\n\nOnly comment for this one is the consolidation prior to entry. However, if I shift to 30m timeframe, it's a more standard entry. Nonetheless, framework and logic is clean for this one despite the loss"
  },
  {
    "id": "es-2026-11-17",
    "title": "ES",
    "date": "2026-11-17",
    "ticker": "ES",
    "direction": "Short",
    "result": "+1.5R",
    "category": "take",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "es-2026-11-17-daily-myd48vpl-1.png"
      ],
      "7h": [
        "es-2026-11-17-7h-myd48wf9-1.png"
      ],
      "LTF": [
        "es-2026-11-17-ltf-myd48x4m-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bearish continuation of previous day\n7h: Asia reversal profile\nLTF: 15m breakout entry out of PDL\n\nNot much to comment on, pretty standard breakout entry that I want to continue taking"
  },
  {
    "id": "es-2026-11-04",
    "title": "ES",
    "date": "2026-11-04",
    "ticker": "ES",
    "direction": "Short",
    "result": "-1R",
    "category": "skip",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "es-2026-11-04-daily-myc90fg5-1.png"
      ],
      "7h": [
        "es-2026-11-04-7h-myc90g9u-1.png"
      ],
      "LTF": [
        "es-2026-11-04-ltf-myc90h01-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Sweep of PDL \n7h: Asia reversal profile\nLTF: 15m breakout entry from PDL\n\nI willingly took an entry on the lagging asset + Asia entry. Two things that needs to be taken out of my system."
  },
  {
    "id": "nq-2026-11-03",
    "title": "NQ",
    "date": "2026-11-03",
    "ticker": "NQ",
    "direction": "Long",
    "result": "BE",
    "category": "skip",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-11-03-daily-myc8sxtc-1.png"
      ],
      "7h": [
        "nq-2026-11-03-7h-myc8syl4-1.png"
      ],
      "LTF": [
        "nq-2026-11-03-ltf-myc8szd4-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Sweep of PDL\n7h: London reversal profile\nLTF: 15m breakout entry\n\nTwo mistakes on my part for this:\n1. Wide SL (155 points)\n2. I failed to take into account the strength switch right at NY open. I took an entry on the lagging asset which is something I am trying to cut out moving forward"
  },
  {
    "id": "nq-2026-10-29",
    "title": "NQ",
    "date": "2026-10-29",
    "ticker": "NQ",
    "direction": "Short",
    "result": "-1R",
    "category": "skip",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-10-29-daily-myc0stse-1.png"
      ],
      "7h": [
        "nq-2026-10-29-7h-myc0sul2-1.png"
      ],
      "LTF": [
        "nq-2026-10-29-ltf-myc0svck-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Continuation of previous day sweep\n7h: Expecting Asia reversal profile from previous day sweep\nLTF: 15m Asia continuation entry from the delayed previous day sweep \n\nFramework + logic are totally fine, but I want to start cutting out Asia entries for 2027."
  },
  {
    "id": "es-2026-10-27",
    "title": "ES",
    "date": "2026-10-27",
    "ticker": "ES",
    "direction": "Short",
    "result": "-1",
    "category": "take",
    "subsection": "9:30am Continuation",
    "charts": {
      "Daily": [
        "es-2026-10-27-daily-myc0igsz-1.png"
      ],
      "7h": [
        "es-2026-10-27-7h-myc0ihnn-1.png"
      ],
      "LTF": [
        "es-2026-10-27-ltf-myc0iibm-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Sweep of PDH\n7h: NY reversal profile\nLTF: NY open creates a reversal SMT with a 3m continuation entry following\n\nA bit similar to 10/23's entry, but this time it's the NY open creating the 7h reversal profile."
  },
  {
    "id": "es-2026-10-23",
    "title": "ES",
    "date": "2026-10-23",
    "ticker": "ES",
    "direction": "Short",
    "result": "-1R",
    "category": "take",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "es-2026-10-23-daily-myc064gl-1.png"
      ],
      "7h": [
        "es-2026-10-23-7h-myc0658b-1.png"
      ],
      "LTF": [
        "es-2026-10-23-ltf-myc065yz-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bearish continuation\n7h: SMT of London Reversal\nLTF: 3m continuation entry with NY open SMT\n\nOne of those trades where these types of entries with the framework will work out more often than not."
  },
  {
    "id": "nq-2026-10-22",
    "title": "NQ",
    "date": "2026-10-22",
    "ticker": "NQ",
    "direction": "Short",
    "result": "+1.5",
    "category": "skip",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-10-22-daily-myaamlbc-1.png"
      ],
      "7h": [
        "nq-2026-10-22-7h-myaamm2q-1.png"
      ],
      "LTF": [
        "nq-2026-10-22-ltf-myaamms1-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bearish continuation of previous day sweep\n7h: Asia Reversal\nLTF: 3m breakout entry of PDL\n\nThe volatility is large, and it allows for an LTF entry, but I want to eliminate all Asia entries and <15m entries pre-open for 2027"
  },
  {
    "id": "nq-2026-10-16",
    "title": "NQ",
    "date": "2026-10-16",
    "ticker": "NQ",
    "direction": "Short",
    "result": "+1.5",
    "category": "take",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-10-16-daily-myaacstz-1.png"
      ],
      "7h": [
        "nq-2026-10-16-7h-myaactpa-1.png"
      ],
      "LTF": [
        "nq-2026-10-16-ltf-myaacuhw-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bearish reversal profile\n7h: London reversal\nLTF: Breakout entry with support of NY open \n\nReversal of daily relevant level -> London reversal profile -> Breakout of Intraday level with support of NY open = Standard Breakout Framework"
  },
  {
    "id": "nq-2026-10-14",
    "title": "NQ",
    "date": "2026-10-14",
    "ticker": "NQ",
    "direction": "Short",
    "result": "-1R",
    "category": "skip",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-10-14-daily-myaa13ac-1.png"
      ],
      "7h": [
        "nq-2026-10-14-7h-myaa142j-1.png"
      ],
      "LTF": [
        "nq-2026-10-14-ltf-myaa14ua-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bearish continuation\n7h: SMT of NY reversal profile\nLTF: CPI drives price into relevant level with a 5-minute breakout entry offered \n\nCPI allowed for the LTF entry due to the massive volatility injection, but the reason I don't want to take this trade again is that I want to stop dropping <15m pre-open."
  },
  {
    "id": "nq-2026-10-13",
    "title": "NQ",
    "date": "2026-10-13",
    "ticker": "NQ",
    "direction": "Short",
    "result": "-1R",
    "category": "skip",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-10-13-daily-mya9mulp-1.png"
      ],
      "7h": [
        "nq-2026-10-13-7h-mya9mvdi-1.png"
      ],
      "LTF": [
        "nq-2026-10-13-ltf-mya9mw45-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Continuation of previous day sweep + breakout of relevant low\n7h: Asia Reversal\nLTF: 15m breakout entry of relevant low\n\nNothing is wrong with this entry, as the framework + logic checks out for any standard breakout entries, but this entry is taken during Asia in which I want to eliminate for 2027."
  },
  {
    "id": "es-2026-10-09",
    "title": "ES",
    "date": "2026-10-09",
    "ticker": "ES",
    "direction": "Long",
    "result": "-1R",
    "category": "skip",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "es-2026-10-09-daily-my6eiryv-1.png"
      ],
      "7h": [
        "es-2026-10-09-7h-my6eb9py-1.png"
      ],
      "LTF": [
        "es-2026-10-09-ltf-my6ebafr-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bullish continuation from previous day's reversal\n7h: Asia reversal\nLTF: 15m London breakout entry of bearish EQ\n\nFor some reason, I was using the bearish EQ of the body instead of the wick that produced a larger range. Nevertheless, this was an important lesson in identifying ideal vs. non-ideal premarket conditions. The way price \"grinded\" bullish is tricky to navigate, and I could've avoided this trade entirely."
  },
  {
    "id": "nq-2026-09-30",
    "title": "NQ",
    "date": "2026-09-30",
    "ticker": "NQ",
    "direction": "Long",
    "result": "BE",
    "category": "take",
    "subsection": "Breakout",
    "charts": {
      "Daily": [
        "nq-2026-09-30-daily-my4xy07x-1.png"
      ],
      "7h": [
        "nq-2026-09-30-7h-my4xy0zz-1.png"
      ],
      "LTF": [
        "nq-2026-09-30-ltf-my4xy1qo-1.png"
      ]
    },
    "images": [],
    "notes": "Daily: Bullish continuation\n7h: London reversal\nLTF: 15m breakout entry \n\nStandard breakout entry with a 15m entry offered, since it's pretty uncommon. The key thing to note here is risk management but other than that, the framework + logic is something to keep executing on"
  },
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
