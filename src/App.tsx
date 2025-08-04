import "./App.css";
import Button from "./components/Button";
import SideButtons from "./components/SideButtons";
import VerticalButtons from "./components/VerticalButtons";

function App() {
  return (
    <>
      <div className="min-h-150 flex flex-col pb-4 pt-2 h-screen dark:bg-neutral-700">
        <div className="flex-1 min-h-0 flex flex-col">
          <Button
            onClick={() => chrome.runtime.sendMessage({ action: "NEW_TAB" })}
          >
            New Tab
          </Button>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <Button
            onClick={() => chrome.runtime.sendMessage({ action: "NEW_WINDOW" })}
          >
            New Window
          </Button>
        </div>
        <div className="[flex:1.5] min-h-0 flex flex-col">
          <SideButtons
            left={() =>
              chrome.runtime.sendMessage({
                action: "CYCLE_TABS",
                direction: "left",
              })
            }
            right={() =>
              chrome.runtime.sendMessage({
                action: "CYCLE_TABS",
                direction: "right",
              })
            }
          >
            Cycle Tabs
          </SideButtons>
        </div>
        <div className="[flex:1.7] min-h-0 flex flex-col mb-3 pt-2">
          <VerticalButtons
            top={() =>
              chrome.runtime.sendMessage({
                action: "SCROLL_TO",
                position: "top",
              })
            }
            down={() =>
              chrome.runtime.sendMessage({
                action: "SCROLL_TO",
                position: "bottom",
              })
            }
          >
            Scroll To
          </VerticalButtons>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <Button
            onClick={() => chrome.runtime.sendMessage({ action: "REOPEN_TAB" })}
          >
            Reopen Tab
          </Button>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <Button
            onClick={() => chrome.runtime.sendMessage({ action: "SELECT_ALL" })}
          >
            Select All
          </Button>
        </div>
        <div className="flex-1 min-h-0 flex flex-col">
          <Button
            onClick={() =>
              chrome.runtime.sendMessage({ action: "VIEW_SOURCE" })
            }
          >
            View Source
          </Button>
        </div>
      </div>
    </>
  );
}

export default App;
