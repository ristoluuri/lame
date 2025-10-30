function isXHost() {
  const host = location.hostname || '';
  return host.includes('x.com') || host.includes('twitter.com');
}

// Apply state (enable/disable)
function applyState(enabled) {
  document.documentElement.classList.toggle('lame-enabled', enabled);
  document.documentElement.classList.toggle('is-x', isXHost());
}

// Check whitelist and enabled flag
chrome.storage.local.get(['enabled', 'whitelist'], (data) => {
  const enabled = data.enabled !== false; // default true
  const whitelist = data.whitelist || [];
  const hostname = location.hostname;

  // If host is in whitelist, disable
  const isWhitelisted = whitelist.some(site => hostname.includes(site));
  applyState(enabled && !isWhitelisted);
});

// React to changes immediately
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local') {
    chrome.storage.local.get(['enabled', 'whitelist'], (data) => {
      const enabled = data.enabled !== false;
      const whitelist = data.whitelist || [];
      const hostname = location.hostname;
      const isWhitelisted = whitelist.some(site => hostname.includes(site));
      applyState(enabled && !isWhitelisted);
    });
  }
});
