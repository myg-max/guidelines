/* OET sub-app return pill (local draft for owner review; not published).
   Included by the Reading, Listening and Writing shells in this repo.
   The external Speaking app is hosted from another repo/path and is NOT
   edited here; to adopt this, include this file there, or link back to the
   hub with ?hub_skill=Speaking&hub_mins=2&hub_score=...&hub_date=YYYY-MM-DD
   (the hub imports and strips those params, storing oet_hub_progress.v1). */
(function(){try{
  if(document.getElementById("oet-hub-back"))return;
  var a=document.createElement("a");
  a.id="oet-hub-back";
  a.href="/guidelines/oet-study-hub/1-index.html";
  a.textContent="\u2190 Study hub";
  a.setAttribute("aria-label","Back to the OET study hub");
  a.style.cssText="position:fixed;left:12px;bottom:12px;z-index:9999;background:#0B2A4A;color:#fff;padding:9px 13px;border-radius:999px;font:600 13px system-ui,-apple-system,sans-serif;text-decoration:none;box-shadow:0 2px 10px rgba(11,42,74,.35)";
  document.body.appendChild(a);
}catch(e){}})();
