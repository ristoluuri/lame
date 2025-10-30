// Get references to DOM elements
const btn = document.getElementById('toggle');
const input = document.getElementById('site-input');
const addBtn = document.getElementById('add-site');
const list = document.getElementById('whitelist');

// Initialize toggle button based on stored 'enabled' state
chrome.storage.local.get('enabled', (data) => {
  const enabled = data.enabled !== false;
  btn.textContent = enabled ? 'Turn OFF globally' : 'Turn ON globally';
});

// Handle toggle button click
btn.addEventListener('click', () => {
  chrome.storage.local.get('enabled', (data) => {
    const enabled = data.enabled !== false;
    // Save the new state and update button text
    chrome.storage.local.set({ enabled: !enabled });
    btn.textContent = !enabled ? 'Turn OFF globally' : 'Turn ON globally';
  });
});

// Function to render the whitelist in the UI
function renderWhitelist(sites) {
  list.innerHTML = ''; // Clear existing list
  sites.forEach((site, index) => {
    const li = document.createElement('li');
    li.textContent = site + ' ';
    
    // Create remove button for each site
    const rm = document.createElement('button');
    rm.textContent = 'x';
    rm.style.fontSize = '10px';
    rm.addEventListener('click', () => {
      // Remove site from list and update storage
      const newSites = sites.filter((_, i) => i !== index);
      chrome.storage.local.set({ whitelist: newSites });
      renderWhitelist(newSites);
    });

    li.appendChild(rm);
    list.appendChild(li);
  });
}

// Load whitelist on startup
chrome.storage.local.get('whitelist', (data) => {
  renderWhitelist(data.whitelist || []);
});

// Add a new site to the whitelist
addBtn.addEventListener('click', () => {
  const site = input.value.trim();
  if (!site) return; // Do nothing if input is empty

  chrome.storage.local.get('whitelist', (data) => {
    const sites = data.whitelist || [];
    if (!sites.includes(site)) {
      sites.push(site);
      chrome.storage.local.set({ whitelist: sites }); // Save updated whitelist
      renderWhitelist(sites); // Update UI
    }
    input.value = ''; // Clear input
  });
});
