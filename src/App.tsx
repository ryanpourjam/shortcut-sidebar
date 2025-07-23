import "./App.css";
import Button from "./components/Button";
import SideButtons from "./components/SideButtons";
import VerticalButtons from "./components/VerticalButtons";

function App() {
  return (
    <>
      <div className="min-h-150 flex flex-col pb-4 pt-2 h-screen dark:bg-neutral-700">
        <div className="flex-1 min-h-0 flex flex-col">
          <Button onClick={NewTab}>New Tab</Button>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <Button onClick={NewWindow}>New Window</Button>
        </div>
        <div className="[flex:1.5] min-h-0 flex flex-col">
          <SideButtons
            left={() => CycleTabs("left")}
            right={() => CycleTabs("right")}
          >
            Cycle Tabs
          </SideButtons>
        </div>
        <div className="[flex:1.7] min-h-0 flex flex-col mb-3 pt-2">
          <VerticalButtons
            top={() => ScrollPage("top")}
            down={() => ScrollPage("bottom")}
          >
            Scroll To
          </VerticalButtons>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <Button onClick={ReopenTab}>Reopen Tab</Button>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <Button onClick={SelectAll}>Select All</Button>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <Button onClick={ViewSource}>View Source</Button>
        </div>
      </div>
    </>
  );
}

function NewTab() {
  chrome.tabs.create({});
}

function NewWindow() {
  chrome.windows.create({});
}

function CycleTabs(direction = "right") {
  chrome.tabs.query({ currentWindow: true }, function (tabs) {
    const nextTab =
      direction === "right"
        ? tabs[(tabs.findIndex((tab) => tab.active) + 1) % tabs.length]
        : tabs[
            (tabs.findIndex((tab) => tab.active) - 1 + tabs.length) %
              tabs.length
          ];
    chrome.tabs.update(nextTab.id, { active: true });
  });
}

function ReopenTab() {
  chrome.sessions.restore();
}

function ScrollPage(position = "bottom") {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    let url = tabs[0].url;
    if (
      tabs.length === 0 ||
      !tabs[0].id ||
      (url &&
        (url.startsWith("chrome://") ||
          url.startsWith("edge://") ||
          url.startsWith("about:")))
    )
      return;

    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: (position) => {
        function findScrollableContainer(
          element: HTMLElement | null = document.activeElement as HTMLElement
        ): HTMLElement | Window {
          while (element) {
            const overflowY = getComputedStyle(element).overflowY;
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
  });
}

function ViewSource() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const viewSourceUrl = "view-source:" + tabs[0].url;
    chrome.tabs.create({ url: viewSourceUrl });
  });
}

function SelectAll() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const url = tabs[0].url;
    if (
      tabs.length === 0 ||
      !tabs[0].id ||
      (url &&
        (url.startsWith("chrome://") ||
          url.startsWith("edge://") ||
          url.startsWith("about:")))
    )
      return;
    chrome.scripting.executeScript({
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
  });
}
export default App;
