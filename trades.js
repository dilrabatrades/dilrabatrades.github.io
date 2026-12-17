/* =====================================================================
   dilrabatrades — YOUR TRADES LIVE HERE
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to add a trade.

   To add a trade:
     1. Upload your chart picture(s) into the "images" folder.
     2. Copy one of the trade blocks below (from { to },) and paste it
        at the TOP of the list, right under "const TRADES = [".
     3. Change the words inside the quotes.
     4. Save (on GitHub: click "Commit changes"). The site updates in ~1 min.

   Rules that keep it working:
     - Keep the quotes "..." around text.
     - Keep the comma after each } block.
     - "id" must be unique, no spaces (use dashes). It becomes the share link,
       e.g. dilrabatrades.github.io/#nvda-breakout
     - "category" must be exactly  "take"  (Would take again)
                                or  "skip"  (Would NOT take again)
     - "subsection" is optional. Type any name you like (e.g. "Breakouts",
       "FOMO", "Revenge trades"). Trades with the same name are grouped
       together automatically. Leave it as "" for no subsection.
     - "result" is optional, e.g. "+2.5R", "+$340", "-1R". Leave "" to hide.
     - For new lines in your notes, use \n
   ===================================================================== */

const SITE = {
  name: "dilrabatrades",
  tagline: "Every trade, the good and the bad. Would I take it again?",
  twitter: "", // optional: your Twitter/X handle without the @, e.g. "dilrabatrades"
};

const TRADES = [
  {
    id: "example-spy-reclaim",
    title: "SPY opening range reclaim",
    date: "2026-12-15",
    ticker: "SPY",
    direction: "Long",
    result: "+2.1R",
    category: "take",
    subsection: "A+ setups",
    images: ["images/example-take.svg"],
    notes:
      "EXAMPLE TRADE — replace me with a real one.\n\nWaited for price to reclaim the opening range high and hold it on a retest. Entry on the retest, stop under the range, target the prior day high.\n\nWhy I'd take it again: I waited for confirmation and didn't chase.",
  },
  {
    id: "example-tsla-fomo",
    title: "TSLA chase after a big green candle",
    date: "2026-12-12",
    ticker: "TSLA",
    direction: "Long",
    result: "-1R",
    category: "skip",
    subsection: "FOMO",
    images: ["images/example-skip.svg"],
    notes:
      "EXAMPLE TRADE — replace me with a real one.\n\nBought after a huge candle because I was scared to miss it. No level, no plan, stop was a guess.\n\nWhy I wouldn't take it again: entered on emotion, not a setup.",
  },
];
