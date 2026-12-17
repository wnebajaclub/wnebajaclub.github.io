/* Home page countdown under "Project GBR4".
   Counts down to the GBR4 reveal; the moment the reveal passes it switches
   to counting down to competition. To change a date, edit EVENTS below.
   Times are US Eastern (-04:00 = daylight time, which covers April and May). */
(function () {
  var EVENTS = [
    { label: "GBR4 Reveal",          at: "2027-04-30T13:00:00-04:00", when: "April 30, 2027 \u00b7 1:00 PM ET" },
    { label: "GBR4 Competition",     at: "2027-05-20T06:00:00-04:00", when: "May 20, 2027 \u00b7 6:00 AM ET" }
  ];
  var DONE_TEXT = "GBR4 is racing. #NotTheFinishLine";

  var box = document.getElementById("gbr-cd");
  if (!box) return;
  var label = document.getElementById("gbr-cd-label");
  var when = document.getElementById("gbr-cd-when");
  var units = box.querySelector(".gbr-cd-units");
  var el = {};
  box.querySelectorAll("[data-u]").forEach(function (n) { el[n.getAttribute("data-u")] = n; });
  var times = EVENTS.map(function (e) { return new Date(e.at).getTime(); });
  var timer;

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function tick() {
    var now = Date.now();
    var i = 0;
    while (i < EVENTS.length && now >= times[i]) i++;
    box.hidden = false;
    if (i === EVENTS.length) {
      label.textContent = DONE_TEXT;
      units.hidden = true;
      when.textContent = "";
      clearInterval(timer);
      return;
    }
    var left = Math.floor((times[i] - now) / 1000);
    label.textContent = EVENTS[i].label;
    when.textContent = EVENTS[i].when;
    el.d.textContent = Math.floor(left / 86400);
    el.h.textContent = pad(Math.floor(left % 86400 / 3600));
    el.m.textContent = pad(Math.floor(left % 3600 / 60));
    el.s.textContent = pad(left % 60);
  }

  tick();
  timer = setInterval(tick, 1000);
})();
