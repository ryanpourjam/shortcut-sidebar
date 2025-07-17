import "./App.css";
import Button from "./components/Button";
import SideButtons from "./components/SideButtons";
import VerticalButtons from "./components/VerticalButtons";

function App() {
  return (
    <>
      <div className="h-screen dark:bg-neutral-700">
        <Button onClick={NewTab}>New Tab</Button>
        <Button onClick={NewWindow}>New Window</Button>
        <SideButtons left={LeftTab} right={RightTab}>
          Cycle Tabs
        </SideButtons>
        <VerticalButtons top={TopPage} down={BottomPage}>
          Scroll To
        </VerticalButtons>
        <Button onClick={ReopenTab}>Reopen Tab</Button>
        <Button onClick={SelectAll}>Select All</Button>
        <Button onClick={ViewSource}>View Source</Button>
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

function RightTab() {
  chrome.tabs.query({ currentWindow: true }, function (tabs) {
    let nextTab = tabs[(tabs.findIndex((tab) => tab.active) + 1) % tabs.length];
    chrome.tabs.update(nextTab.id, { active: true });
  });
}

function LeftTab() {
  chrome.tabs.query({ currentWindow: true }, function (tabs) {
    let lastTab =
      tabs[
        (tabs.findIndex((tab) => tab.active) - 1 + tabs.length) % tabs.length
      ];
    chrome.tabs.update(lastTab.id, { active: true });
  });
}

function ReopenTab() {
  chrome.sessions.restore();
}

function TopPage() {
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
      func: () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
    });
  });
}

function BottomPage() {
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
      func: () => {
        window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth",
        });
      },
    });
  });
}

function ViewSource() {
  chrome.tabs.query({ currentWindow: true }, function (tabs) {
    let activeTabIndex = tabs.findIndex((tab) => tab.active);
    let url = tabs[activeTabIndex].url;
    const viewSourceUrl = "view-source:" + url;
    chrome.tabs.create({ url: viewSourceUrl });
  });
}

function SelectAll() {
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
