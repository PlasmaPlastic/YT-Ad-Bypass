let isRunning = false;

function isAdShowing() {
  const html = document.documentElement;
  const hasAdClass = html.classList.contains('ad-showing') || document.querySelector('.ad-showing');
  const adModule = document.querySelector('.ytp-ad-module');
  const adOverlay = document.querySelector('.ytp-ad-player-overlay');
  const adText = document.querySelector('.ytp-ad-text');
  const isModuleVisible = adModule && adModule.offsetParent !== null;
  return hasAdClass || isModuleVisible || !!adOverlay || (adText && adText.offsetParent !== null);
}

async function bypassLoop() {
  if (isRunning) return;
  if (!location.href.includes("youtube.com/watch")) {
    console.log("[Bypass] Not a YouTube watch page");
    return;
  }
  isRunning = true;
  let tries = 0;
  const maxTries = 15;
  console.log("[Bypass] Started with Alt+A");

  while (isAdShowing() && tries < maxTries) {
    tries++;
    console.log(`[Bypass] Ad detected (${tries}/${maxTries})`);
    const currentUrl = location.href;
    history.back();
    await new Promise(r => setTimeout(r, 400));
    if (!location.href.includes("youtube.com")) {
      history.forward();
      await new Promise(r => setTimeout(r, 600));
      if (isAdShowing()) location.href = currentUrl;
    } else {
      history.forward();
    }
    await new Promise(r => setTimeout(r, 1300));
  }

  console.log(tries >= maxTries ? "[Bypass] Failed" : `[Bypass] Done after ${tries} tries`);
  isRunning = false;
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "bypass-ad") bypassLoop();
});

// Also allow direct Alt+A in content script as backup
document.addEventListener('keydown', (e) => {
  if (e.altKey && e.code === 'KeyA' && !e.ctrlKey && !e.shiftKey) {
    e.preventDefault();
    bypassLoop();
  }
});

console.log("[Bypass] Loaded - Alt+A ready");
