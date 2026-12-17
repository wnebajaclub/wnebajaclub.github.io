// Temporary top-of-page banner.
//
// Edit the settings below — nothing else needs touching.
//   MESSAGE  the line of text in the banner. Leave empty to hide the banner.
//   ENDS     when the banner disappears on its own. Either a day, "YYYY-MM-DD"
//            (gone the day after), or an exact time with the Eastern offset,
//            "YYYY-MM-DDTHH:MM:SS-05:00" (gone at that moment). The date is never
//            shown to visitors. Leave empty to keep it up until it's removed.
//   URL      optional link for a button. Leave empty for a banner with no button.
//   BUTTON   the button label (only used when URL is set).
//   LABEL    what screen readers announce the banner as.
//
// Visitors can't close the banner; it stays up on every visit until ENDS passes.
// To take it down early: set MESSAGE to "".
const BANNER = {
  MESSAGE: "Thank you and congratulations to our graduating seniors, Brandon Lang and Kaede Wood, for everything you've given Golden Bear Racing!",
  ENDS: "2027-01-08T06:00:00-05:00", // second Friday of January, 6 AM Eastern
  URL: "",
  BUTTON: "",
  LABEL: "Congratulations to our graduating seniors",
};

(function () {
  if (!BANNER.MESSAGE) return;

  // Hide automatically once ENDS has passed.
  if (BANNER.ENDS) {
    const end = new Date(BANNER.ENDS.includes("T") ? BANNER.ENDS : BANNER.ENDS + "T23:59:59");
    if (!isNaN(end) && new Date() >= end) return;
  }

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const button = BANNER.URL
    ? '<a class="promo-btn" href="' + esc(BANNER.URL) + '" target="_blank" rel="noopener">' + esc(BANNER.BUTTON || "Learn more") + "</a>"
    : "";

  // Inserted where this script tag sits (just above the header), synchronously,
  // so the page doesn't jump when it appears.
  document.currentScript.insertAdjacentHTML(
    "beforebegin",
    '<aside class="promo-banner" role="region" aria-label="' + esc(BANNER.LABEL) + '">' +
    '<div class="promo-inner">' +
    '<p class="promo-text">' + esc(BANNER.MESSAGE) + "</p>" +
    button +
    "</div>" +
    "</aside>"
  );
})();
