// The free-claim words count down by the visitor's own calendar and go away after the last free day.
// The date comes from FREE_LAST_DAY in trr-launch, scripts/launch_words.mjs.
for (const el of document.querySelectorAll("[data-free-last]")) {
  const now = new Date();

  // Whole calendar days, so a clock change never shifts the count.
  const left = (Date.parse(el.dataset.freeLast) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86_400_000;

  if (left < 0) {
    if (el.dataset.freeAfter) el.textContent = el.dataset.freeAfter;
    else el.hidden = true;
  } else if (el.dataset.freeCount !== undefined) {
    el.textContent = left === 0 ? "Last day to claim it free" : `${left} ${left === 1 ? "day" : "days"} left to claim it free`;
  }
}
