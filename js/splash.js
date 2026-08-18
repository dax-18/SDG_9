/* SDG 09 splash screen — holds for 4 seconds, fades out, then opens the home page. */
(function () {
  var TOTAL = 4000; // total time on screen (ms)
  var FADE = 400; // fade-out duration (ms)
  var HOME = "./home.html"; // use the site-root-safe relative path for the landing page

  var splash = document.getElementById("splash");

  function go() {
    window.location.replace(HOME);
  }

  window.setTimeout(function () {
    if (splash) splash.classList.add("is-leaving");
  }, TOTAL - FADE);

  window.setTimeout(go, TOTAL);

  // Let impatient visitors skip ahead.
  document.addEventListener("click", go);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " " || e.key === "Escape") go();
  });
})();
