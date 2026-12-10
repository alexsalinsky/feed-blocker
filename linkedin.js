// LinkedIn: hide the home feed but keep the site usable. On the feed (/feed
// and its tabs like /feed/foryou/, plus the bare root when signed in) the
// page's main column is hidden and a short note takes its place. The top
// bar stays, so search, Messaging, Jobs, My Network and Notifications all
// still work from there. A single post someone sends you (/feed/update/...)
// and every other page show normally. Nothing is redirected.
//
// The signed-out sign-in page also lives at /, so the root only counts as the
// feed once the page has the signed-in nav (a link to messaging or My Network).
const LI_FEED = /^\/feed(\/(?!update\/)[^/]+)?\/?$/i;
const LI_ROOT = /^\/(home\/?)?$/i;
const STYLE_ID = "fb-li-hide-feed";
const NOTE_ID = "fb-li-note";

function signedIn() {
  return !!document.querySelector('a[href*="/messaging"], a[href*="/mynetwork"]');
}

function onFeed() {
  const p = location.pathname;
  return LI_FEED.test(p) || (LI_ROOT.test(p) && signedIn());
}

function hide() {
  if (!document.getElementById(STYLE_ID)) {
    const s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = 'main, [role="main"], .scaffold-layout__main, .scaffold-layout__aside { visibility: hidden !important; }';
    (document.head || document.documentElement).appendChild(s);
  }
  if (!document.getElementById(NOTE_ID) && document.body) {
    const n = document.createElement("div");
    n.id = NOTE_ID;
    n.textContent = "Feed hidden. Use the top bar for search, messages, jobs and notifications.";
    n.style.cssText = "position:fixed;top:45%;left:0;right:0;text-align:center;font:16px system-ui,sans-serif;color:#666;z-index:2147483647;pointer-events:none;";
    document.body.appendChild(n);
  }
}

function show() {
  document.getElementById(STYLE_ID)?.remove();
  document.getElementById(NOTE_ID)?.remove();
}

setInterval(() => (onFeed() ? hide() : show()), 250);
