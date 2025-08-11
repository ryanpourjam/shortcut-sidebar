# Shortcut Sidebar

<p>
<img src = src/assets/icons/icon128.png>
</p>
A Chrome extension that uses a sidebar to provide quick access to essential keyboard shortcuts, including tab cycling, select all, view source, and more. No need to access a keyboard or memorize hotkeys. Ideal for tablet mode users.

## Screenshots

<p>
<img src = "src/assets/screenshots/light-mode.png", width=700>
<br>
<em>Light mode</em>
</p>
<p>
<img src = "src/assets/screenshots/dark-mode.png", width=700>
<br>
<em>Dark mode</em>
</p>

---

## Features

- **Tab Navigation**: Instantly cycle between open tabs with a visual interface.
- **Dark/Light Mode Support**: Automatically activated based on browser preferences.
- **Persistent Sidebar**: Remains open across tabs for uninterrupted usage no matter which shortcut is used.
- **Toggleable**: Open and close the sidebar as needed by clicking the extension icon.
- **Works on Any Site**: Uses appropriate permissions to inject functionality globally.

---

## Tech Stack

| Tool             | Purpose                       |
| ---------------- | ----------------------------- |
| **TypeScript**   | Type-safe Javascript          |
| **React**        | Modular UI components         |
| **Tailwind CSS** | Modern, utility-first styling |
| **Vite**         | Bundling tool                 |
| **Chrome APIs**  | Browser/Tab control           |

---

## Installation

### For Users

Download from Chrome Store: https://chromewebstore.google.com/detail/shortcut-sidebar/jjnojhichfmoaiapfcmgoadbaimhclai

### For Developers

1. Clone this repository:

```bash
git clone
cd shortcut-sidebar
```

2. Install dependencies:

```bash
npm install
```

3. Build the extension:

```bash
npm run build
```

4. Open Chrome and navigate to `chrome://extensions/`

5. Enable "Developer mode" in the top right corner

6. Click "Load unpacked" and select the `dist` folder

## Permissions

This extension requires the following permissions:

- **`scripting`**: Perform shortcuts like scrolling and selecting content.
- **`sidePanel`**: Unlock sidepanel functionality.
- **`sessions`**: Reopen closed tab.
- **`<all_urls>`**: Due to the nature of the extension, activeTab is not sufficient to perform shortcuts using a sidebar.

## Project Structure

```
shortcut-sidebar/
├── src/
│   ├── assets/                # Extension icons and screenshots
│   ├── components/            # React buttons
│   ├── App.tsx                # Sidebar UI
│   ├── App.css                # Sidebar styles
│   ├── background.ts          # Background script
│   ├── main.tsx               # React entry point
│   └── vite-env.d.ts          # Type definitions
├── eslint.config.js           # Code linting
├── index.html                 # Sidebar HTML
├── manifest.json              # Extension configuration
├── package-lock.json          # Locks dependencies
├── package.json               # Dependencies and scripts
├── tsconfig.app.json          # Extended Typescript configuration
├── tsconfig.json              # Base Typescript configuration
├── tsconfig.node.json         # Extended Typescript configuration
├── vite.config.ts             # Vite configuration
└── README.md
```

## Privacy Policy

This extension does not collect/store personal information. No data is shared with third parties.

All permissions are used strictly to perform what is expected.
