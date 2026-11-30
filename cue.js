// Some sites get their own line on the blocked page.
const SITES = {
  shorts: ["You decided Shorts are bad for you.", "Search and regular videos still open."],
  linkedin: ["You decided the LinkedIn feed is bad for you.", "Messages, notifications, profiles, jobs and search still open."],
};
const site = SITES[new URLSearchParams(location.search).get("site")];
if (site) {
  document.getElementById("why").textContent = site[0];
  document.querySelector("small").textContent = site[1];
}

// Matches the 10s CSS breathing animation: 5s in, 5s out.
const cue = document.getElementById("cue");
let inhale = true;
setInterval(() => {
  inhale = !inhale;
  cue.textContent = inhale ? "Breathe in" : "Breathe out";
}, 5000);
