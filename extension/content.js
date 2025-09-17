// Simple doomscrolling heuristic: frequent scroll events and long dwell time
let scrollEvents = 0;
let lastNudgeTime = 0;
let pageStart = Date.now();

function sampleVisibleText() {
  const nodes = Array.from(document.querySelectorAll('p, h1, h2, h3, h4'));
  const text = nodes.slice(0, 10).map(n => (n.innerText || '').trim()).join(' ').slice(0, 400);
  return text;
}

function checkDoomscroll() {
  const elapsed = (Date.now() - pageStart) / 1000;
  const sinceLast = (Date.now() - lastNudgeTime) / 1000;
  if (elapsed > 60 && scrollEvents > 200 && sinceLast > 120) {
    lastNudgeTime = Date.now();
    chrome.runtime.sendMessage({ type: 'doomscroll_detected', sampleText: sampleVisibleText() });
    scrollEvents = 0;
  }
}

window.addEventListener('scroll', () => {
  scrollEvents += 1;
});

setInterval(checkDoomscroll, 5000);


