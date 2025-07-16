const panelState: Record<number, boolean> = {};

chrome.action.onClicked.addListener(async (tab) => {
  const tabId = tab.id;
  if (typeof tabId !== 'number') return;

  const isOpen = panelState[tabId] === true;

  if (isOpen) {
    // Disable (close) the side panel
    await chrome.sidePanel.setOptions({
      tabId,
      enabled: false
    });
    panelState[tabId] = false;
  } else {
    // Enable and open the side panel
    await chrome.sidePanel.setOptions({
      tabId,
      path: 'index.html',
      enabled: true
    });
    await chrome.sidePanel.open({ tabId });
    panelState[tabId] = true;
  }
});