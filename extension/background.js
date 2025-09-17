const API_BASE_DEFAULT = 'http://localhost:8000';

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ apiBase: API_BASE_DEFAULT, userId: 'demo-user' });
});

function withinQuietHours(start, end, now = new Date()) {
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  const curr = now.getHours() * 60 + now.getMinutes();
  const s = sh * 60 + sm;
  const e = eh * 60 + em;
  if (s <= e) return curr >= s && curr <= e; // same day
  return curr >= s || curr <= e; // spans midnight
}

let lastNotifyAt = 0;

chrome.runtime.onMessage.addListener(async (msg, sender, sendResponse) => {
  if (msg.type === 'doomscroll_detected') {
    const { apiBase, userId, quietStart, quietEnd, cooldownMinutes } = await chrome.storage.local.get(['apiBase', 'userId', 'quietStart', 'quietEnd', 'cooldownMinutes']);
    const cooldownMs = (cooldownMinutes || 15) * 60 * 1000;
    if (Date.now() - lastNotifyAt < cooldownMs) return;
    if (withinQuietHours(quietStart || '22:00', quietEnd || '07:00')) return;
    try {
      const res = await fetch(`${apiBase || API_BASE_DEFAULT}/nudge`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId || 'demo-user', recent_text: msg.sampleText, pattern: 'doomscrolling' })
      });
      const data = await res.json();
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icon48.png',
        title: 'CalmScroll',
        message: data.message || 'Time for a short pause?'
      });
      lastNotifyAt = Date.now();
    } catch (e) {
      // ignore network errors
    }
  }
});


