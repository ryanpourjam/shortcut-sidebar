chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) => console.error(error));

  const actionHandlers: Record<string, (message: any) => void> = {
    NEW_TAB: handleNewTab,
    NEW_WINDOW: handleNewWindow,
    CYCLE_TABS: handleCycleTabs,
    SCROLL_TO: handleScrollTo,
    REOPEN_TAB: handleReopenTab,
    SELECT_ALL: handleSelectAll,
    VIEW_SOURCE: handleViewSource,
  };
  chrome.runtime.onMessage.addListener((message) => {
    const handler = actionHandlers[message.action];
    handler(message);
});

  async function handleNewTab(){
    chrome.tabs.create({});
  }

  async function handleNewWindow(){
    chrome.windows.create({});
  }

  async function handleCycleTabs(message: {direction: string}){
    const tabs = await getTabs(undefined);
    if(!tabs){
      return
    }
    const nextTab =
      message.direction === "right"
        ? tabs[(tabs.findIndex((tab) => tab.active) + 1) % tabs.length]
        : tabs[
            (tabs.findIndex((tab) => tab.active) - 1 + tabs.length) %
              tabs.length
          ];
    chrome.tabs.update(nextTab.id, { active: true });
  }

  async function handleScrollTo(message: {position: string}){
    const tabs = await getTabs(true);
    if(!tabs){
      return
    }
    const url = String(tabs[0].url);
    if(check(url,tabs) || tabs[0].id == undefined) return;
    const position = message.position;
    try{
      await chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: (position) => {
      
        function findScrollableContainer(): HTMLElement | Window {
          let element = document.activeElement as HTMLElement | null;
          while (element) {
            const overflowY = window.getComputedStyle(element).overflowY;
            if (
              (overflowY === "auto" || overflowY === "scroll") &&
              element.scrollHeight > element.clientHeight
            ) {
              return element;
            }
            element = element.parentElement;
          }
          return window;
        }
        const scrollContainer = findScrollableContainer();
        if (scrollContainer instanceof HTMLElement) {
          const scrollValue =
            position === "bottom" ? scrollContainer.scrollHeight : 0;

          scrollContainer.scrollTo({
            top: scrollValue,
            behavior: "smooth",
          });
        } else {
          const scrollValue =
            position === "bottom"
              ? Math.max(
                  document.body.scrollHeight,
                  document.documentElement.scrollHeight
                )
              : 0;
          window.scrollTo({
            top: scrollValue,
            behavior: "smooth",
          });
        }
      },
      args: [position],
    });
    }
    catch(err){
      console.log(err);
      return
    }
  }

  async function handleReopenTab(){
    try{
      chrome.sessions.restore();
    }
    catch(err){
      console.log(err);
      return
    }
  }

  async function handleSelectAll(){
    const tabs = await getTabs(true);
    if(!tabs){
      return
    }
    const url = String(tabs[0].url);
    if(check(url,tabs) || tabs[0].id == undefined) return;
    try{
      await chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: () => {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(document.body);
        if (!selection) {
          return;
        }
        selection.removeAllRanges();
        selection.addRange(range);
      },
    });
    }
    catch(err){
      console.log(err);
    }
  }
 
  async function handleViewSource(){
    const tabs = await getTabs(true);
    if(!tabs){
      return
    }
    const viewSourceUrl = "view-source:" + tabs[0].url;
    chrome.tabs.create({ url: viewSourceUrl });
  }

  async function getTabs(active: boolean | undefined): Promise<chrome.tabs.Tab[] | null>{
    try{
      return await chrome.tabs.query({ active: active, currentWindow: true });
    }
    catch(err){
      console.log(err);
      return null;
    }
  }
 
function check(url: string, tabs: chrome.tabs.Tab[]): boolean{
    return tabs.length === 0 ||
        url.startsWith("chrome://") ||
          url.startsWith("edge://") ||
          url.startsWith("about:");
}