// LinkedIn: the home feed (/feed) goes to the bouncer page. A single post
// someone sends you (/feed/update/...), messages, notifications, profiles,
// jobs and search all still work. The network rule catches full loads;
// this catches the logo and Home clicks inside the site.
const LI_FEED = /^\/feed\/?$/i;
const liBlocked = chrome.runtime.getURL("blocked.html?site=linkedin");

setInterval(() => {
  if (LI_FEED.test(location.pathname)) location.replace(liBlocked);
}, 250);
